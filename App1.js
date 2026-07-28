import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, SafeAreaView, ActivityIndicator, FlatList, Image, Modal, ScrollView, Alert } from 'react-native';
import { HeartPulse, Check, X, ShoppingBag, Globe, Coins, LogOut, ArrowLeft } from 'lucide-react-native';
import API_URL from './config';
import { AppProvider, useApp } from './src/context/AppContext';
import { registerForPushNotificationsAsync } from './registerForPushNotificationsAsync';

function MainAppScreen() {
  const { 
    user, setUser, 
    language, setLanguage, 
    currency, setCurrency, 
    cartItems, setcartItems, 
    orders, setOrders, 
    t, formatPrice 
  } = useApp();

  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', isError: false });

  const [menuItems, setMenuItems] = useState([]);
  const [menuLoading, setMenuLoading] = useState(false);
  const [cartVisible, setcartVisible] = useState(false);
  const [address, setAddress] = useState('');
  const [viewingOrders, setViewingOrders] = useState(false);

  // Advanced Optional Customization State Fields
  const [selectedItem, setSelectedItem] = useState(null); 
  const [modifierVisible, setModifierVisible] = useState(false); 
  const [selectedMods, setSelectedMods] = useState([]); 
  const [medicalNotes, setMedicalNotes] = useState(''); 

  const MEDICAL_MODIFIERS = [
    { id: 'no_salt', label: language === 'sw' ? 'Bila Chumvi ya Ziada' : 'No Added Salt', description: language === 'sw' ? 'Chakula kinatayarishwa bila chumvi kabisa ya sodium.' : 'Prepared with zero added sodium or seasoning salts.' },
    { id: 'no_sugar', label: language === 'sw' ? 'Bila Sukari Iliyoongezwa' : 'Zero Sugar Added', description: language === 'sw' ? 'Inabadilisha sukari ya kawaida na mbadala salama wa afya.' : 'Substitutes sugars with natural low-glycemic health alternatives.' },
    { id: 'gluten_free', label: language === 'sw' ? 'Sio na Gluten (Gluten-Free)' : 'Gluten-Free Kitchen Prep', description: language === 'sw' ? 'Kupikwa kwa kutumia vyombo maalum ili kutenganisha mzio.' : 'Cooked using dedicated pans to isolate wheat allergens.' }
  ];

  useEffect(() => {
    if (user) {
      fetchMenu();
      fetchOrders();
      syncPushToken();
    }
  }, [user]);

  const syncPushToken = async () => {
    try {
      const token = await registerForPushNotificationsAsync();
      if (token && user?.id) {
        await fetch(`${API_URL}/api/auth/push-token`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: user.id, token: token }),
        });
      }
    } catch (e) {
      console.log("Token sync skipped in simulation.");
    }
  };

  const fetchMenu = async () => {
    setMenuLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/menu`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setMenuItems(data);
    } catch (error) {
      console.error(error.message);
    }
    setMenuLoading(false);
  };

  const fetchcart = async () => {
    try {
      const response = await fetch(`${API_URL}/api/cart/${user.id}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setcartItems(data);
      setcartVisible(true);
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const removeFromcart = async (cartItemId) => {
    try {
      const response = await fetch(`${API_URL}/api/cart/remove/${cartItemId}`, { method: 'DELETE' });
      if (!response.ok) throw new Error("Removal failed");
      setcartItems((prev) => prev.filter(item => item.id !== cartItemId));
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const handleOpenModifiers = (item) => {
    setSelectedItem(item);
    setSelectedMods([]); 
    setMedicalNotes('');
    setModifierVisible(true);
  };

  const toggleModifier = (modId) => {
    if (selectedMods.includes(modId)) {
      setSelectedMods(prev => prev.filter(id => id !== modId));
    } else {
      setSelectedMods(prev => [...prev, modId]);
    }
  };

  const syncSettingsOnBackend = async (newLang, newCurr) => {
    if (!user?.id) return;
    try {
      await fetch(`${API_URL}/api/user/settings`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, language: newLang, currency: newCurr }),
      });
    } catch (e) {
      console.log("Settings synchronization delayed.");
    }
  };

  const toggleLanguage = () => {
    const targetLang = language === 'sw' ? 'en' : 'sw';
    setLanguage(targetLang);
    syncSettingsOnBackend(targetLang, currency);
  };

  const toggleCurrency = () => {
    const targetCurr = currency === 'TZS' ? 'USD' : 'TZS';
    setCurrency(targetCurr);
    syncSettingsOnBackend(language, targetCurr);
  };

  const addTocartWithCustomizations = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/api/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          menuItemId: selectedItem.id,
          quantity: 1,
          customModifications: selectedMods,
          chefInstructions: medicalNotes
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      
      setModifierVisible(false);
      Alert.alert(language === 'sw' ? 'Imefanikiwa' : 'Success', t('success_basket'));
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async () => {
    if (!address.trim()) {
      Alert.alert("Error", t('address_placeholder'));
      return;
    }
    try {
      const response = await fetch(`${API_URL}/api/orders/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          userId: user.id, 
          deliveryAddress: address,
          customerLat: -6.771234, // Mock current location centered in Dar es Salaam
          customerLon: 39.224156 
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      Alert.alert(language === 'sw' ? 'Imefanikiwa' : 'Success', t('success_checkout'));
      setAddress('');
      setcartItems([]);
      setcartVisible(false);
      fetchOrders();
      setViewingOrders(true);
    } catch (error) {
      Alert.alert("Checkout Error", error.message);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await fetch(`${API_URL}/api/orders/customer/${user.id}`);
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error(error.message);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => {
      const price = currency === 'USD' ? item.menu_items.price_usd : item.menu_items.price_tzs;
      return sum + (price * item.quantity);
    }, 0).toFixed(2);
  };

  const handleAuth = async () => {
    if (!email || !password || (!isLogin && !fullName)) {
      setMessage({ text: 'Please fill in all fields', isError: true });
      return;
    }
    setLoading(true);
    setMessage({ text: '', isError: false });
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup';
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isLogin ? { email, password } : { email, password, fullName, preferredLanguage: language, preferredCurrency: currency }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      
      if (isLogin) {
        setUser(data.user);
        setLanguage(data.user.language);
        setCurrency(data.user.currency);
      } else {
        setMessage({ text: language === 'sw' ? 'Usajili umefanikiwa! Tafadhali ingia.' : 'Sign up successful! Please log in.', isError: false });
        setIsLogin(true);
      }
    } catch (error) {
      setMessage({ text: error.message, isError: true });
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <SafeAreaView style={styles.menuContainer}>
        {/* TOP DYNAMIC BRAND HEADER HUB */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.cartButton} onPress={fetchcart}>
            <Text style={styles.cartBtnText}>🛒 {t('basket')} ({cartItems.length})</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{viewingOrders ? t('orders') : t('discover')}</Text>
          
          <View style={styles.utilHeaderActionsRow}>
            <TouchableOpacity style={styles.circleToggleBtn} onPress={toggleLanguage}>
              <Globe color="#4a5568" size={16} />
              <Text style={styles.toggleBtnLabel}>{language.toUpperCase()}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.circleToggleBtn} onPress={toggleCurrency}>
              <Coins color="#4a5568" size={16} />
              <Text style={styles.toggleBtnLabel}>{currency}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.logoutButton} onPress={() => viewingOrders ? setViewingOrders(false) : setUser(null)}>
              {viewingOrders ? <ArrowLeft color="#fff" size={16} /> : <LogOut color="#fff" size={16} />}
            </TouchableOpacity>
          </View>
        </View>

        {/* REVENUE TRACK HISTORY OR FEED SWITCH */}
        {viewingOrders ? (
          <FlatList
            data={orders}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ padding: 16 }}
            ListEmptyComponent={<Text style={styles.emptycartText}>{t('no_orders')}</Text>}
            renderItem={({ item }) => (
              <View style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <Text style={styles.orderId}>ID: ...{item.id.slice(-6).toUpperCase()}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: item.status === 'pending' ? '#fff3cd' : '#d4edda' }]}>
                    <Text style={{ fontWeight: 'bold', color: item.status === 'pending' ? '#856404' : '#155724' }}>{item.status.toUpperCase()}</Text>
                  </View>
                </View>
                <Text style={styles.orderDetails}>📍 Route: {item.delivery_address}</Text>
                <Text style={styles.orderTotal}>{t('grand_total')}: {currency === 'USD' ? `$${Number(item.total_usd).toFixed(2)}` : `TSh ${Number(item.total_tzs).toLocaleString()}`}</Text>
              </View>
            )}
          />
        ) : (
          menuLoading ? (
            <ActivityIndicator size="large" color="#ff4757" style={{ flex: 1 }} />
          ) : (
            <FlatList
              data={menuItems}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContainer}
              renderItem={({ item }) => (
                <View style={styles.menuCard}>
                  <Image source={{ uri: item.image_url }} style={styles.foodImage} />
                  <View style={styles.foodDetails}>
                    <Text style={styles.foodName}>{language === 'sw' ? item.name_sw : item.name_en}</Text>
                    <Text style={styles.foodDescription}>{language === 'sw' ? item.desc_sw : item.desc_en}</Text>
                    <View style={styles.priceRow}>
                      <Text style={styles.foodPrice}>{formatPrice(item.price_tzs, item.price_usd)}</Text>
                      <TouchableOpacity style={styles.addcartBtn} onPress={() => handleOpenModifiers(item)}>
                        <Text style={styles.addcartText}>{t('customize')}</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            />
          )
        )}

        {/* --- DIET AND INGREDIENT EXCLUSIONS OPTIONAL SHEET --- */}
        <Modal visible={modifierVisible} animationType="slide" transparent>
          <View style={styles.modalOverlayContainer}>
            <View style={styles.bottomModifierSheet}>
              <View style={styles.sheetHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <HeartPulse color="#ff4757" size={22} />
                  <Text style={styles.sheetTitle}>{t('special_mods')}</Text>
                </View>
                <TouchableOpacity style={styles.closeSheetIcon} onPress={() => setModifierVisible(false)}>
                  <X color="#495057" size={18} />
                </TouchableOpacity>
              </View>
              <ScrollView style={{ paddingHorizontal: 20 }}>
                <Text style={styles.customisingTargetLabel}>{language === 'sw' ? 'Chakula' : 'Dish'}: <Text style={{ color: '#212529', fontWeight: 'bold' }}>{language === 'sw' ? selectedItem?.name_sw : selectedItem?.name_en}</Text></Text>
                <Text style={styles.instructionText}>{language === 'sw' ? 'Chagua marekebisho ya hiari ya afya au mlo wako hapa:' : 'Select optional health omissions or parameters for your kitchen chef recipe below:'}</Text>
                {MEDICAL_MODIFIERS.map((mod) => {
                  const isChecked = selectedMods.includes(mod.id);
                  return (
                    <TouchableOpacity key={mod.id} style={[styles.modifierRowCard, isChecked && styles.activeModifierCard]} onPress={() => toggleModifier(mod.id)}>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.modLabelText, isChecked && styles.activeModLabelText]}>{mod.label}</Text>
                        <Text style={styles.modDescriptionText}>{mod.description}</Text>
                      </View>
                      <View style={[styles.checkboxAnchor, isChecked && styles.checkboxAnchorChecked]}>
                        {isChecked && <Check color="#fff" size={12} strokeWidth={3} />}
                      </View>
                    </TouchableOpacity>
                  );
                })}
                <Text style={styles.textareaTitleLabel}>{t('cooking_notes')}</Text>
                <TextInput style={styles.medicalNotesTextArea} placeholder={t('notes_placeholder')} placeholderTextColor="#adb5bd" multiline numberOfLines={3} value={medicalNotes} onChangeText={setMedicalNotes} />
                <TouchableOpacity style={styles.submitCustomisedBtn} onPress={addTocartWithCustomizations}>
                  <Text style={styles.submitCustomisedText}>{t('lock_recipe')}</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* --- FULL SHOPPING BASKET SUMMARY CHECKOUT MODAL --- */}
        <Modal visible={cartVisible} animationType="slide">
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t('basket')}</Text>
              <TouchableOpacity style={styles.closeBtn} onPress={() => setcartVisible(false)}>
                <Text style={styles.closeBtnText}>X</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={cartItems}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ padding: 20 }}
              ListEmptyComponent={<Text style={styles.emptycartText}>{t('empty_basket')}</Text>}
              renderItem={({ item }) => (
                <View style={styles.cartItemRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cartItemName}>{language === 'sw' ? item.menu_items.name_sw : item.menu_items.name_en} (x{item.quantity})</Text>
                    {item.custom_modifications.length > 0 && <Text style={styles.modsSummaryIndicatorText}>✨ Modifiers: {item.custom_modifications.join(', ')}</Text>}
                    <Text style={styles.cartItemPrice}>{formatPrice(item.menu_items.price_tzs * item.quantity, item.menu_items.price_usd * item.quantity)}</Text>
                  </View>
                  <TouchableOpacity style={styles.removeBtn} onPress={() => removeFromcart(item.id)}>
                    <Text style={styles.removeBtnText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              )}
            />
            {cartItems.length > 0 && (
              <View style={styles.checkoutFooter}>
                <TextInput style={styles.addressInput} placeholder={t('address_placeholder')} value={address} onChangeText={setAddress} />
                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>{t('grand_total')}:</Text>
                  <Text style={styles.totalValue}>{currency === 'USD' ? `$${calculateTotal()}` : `TSh ${Number(calculateTotal()).toLocaleString()}`}</Text>
                </View>
                <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
                  <Text style={styles.checkoutText}>{t('checkout')}</Text>
                </TouchableOpacity>
              </View>
            )}
          </SafeAreaView>
        </Modal>

        {/* BOTTOM QUICK ORDERS FLOATING TRACK BAR LINK */}
        {!viewingOrders && orders.length > 0 && (
          <TouchableOpacity style={styles.floatingTrackBannerBar} onPress={() => setViewingOrders(true)}>
            <Text style={styles.floatingTrackText}>📦 {language === 'sw' ? 'Fuatilia Maagizo Yako Hapa' : 'Track Active Delivery Statuses'}</Text>
          </TouchableOpacity>
        )}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* QUICK LANGUAGE/CURRENCY TOGGLE ROW BEFORE LOGIN */}
      <View style={styles.preAuthTogglesRow}>
        <TouchableOpacity style={styles.circleToggleBtn} onPress={toggleLanguage}>
          <Globe color="#4a5568" size={14} />
          <Text style={styles.toggleBtnLabel}>{language.toUpperCase()}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.circleToggleBtn} onPress={toggleCurrency}>
          <Coins color="#4a5568" size={14} />
          <Text style={styles.toggleBtnLabel}>{currency}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>{isLogin ? t('welcome') : t('signup')}</Text>
        {message.text ? <Text style={[styles.message, message.isError ? styles.error : styles.success]}>{message.text}</Text> : null}
        
        {!isLogin && <TextInput style={styles.input} placeholder={language === 'sw' ? 'Jina Kamili' : 'Full Name'} value={fullName} onChangeText={setFullName} autoCapitalize="words" />}
        <TextInput style={styles.input} placeholder="Email Address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} autoCapitalize="none" />
        
        <TouchableOpacity style={styles.button} onPress={handleAuth} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>{isLogin ? t('login') : t('signup')}</Text>}
        </TouchableOpacity>
        
        <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={styles.switchLink}>
          <Text style={styles.switchText}>{isLogin ? t('switch_signup') : t('switch_login')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppScreen />
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', justifyContent: 'center' },
  preAuthTogglesRow: { flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 30, marginBottom: 10, gap: 10 },
  card: { width: '85%', alignSelf: 'center', backgroundColor: '#fff', padding: 24, borderRadius: 16, elevation: 4 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#212529' },
  input: { borderBottomWidth: 1, borderColor: '#dee2e6', paddingVertical: 10, marginBottom: 16, fontSize: 16 },
  button: { backgroundColor: '#ff4757', paddingVertical: 14, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  switchLink: { marginTop: 20, alignItems: 'center' },
  switchText: { color: '#495057', fontSize: 14 },
  message: { fontSize: 14, padding: 10, borderRadius: 6, marginBottom: 15, textAlign: 'center', fontWeight: '500' },
  error: { backgroundColor: '#ffe3e3', color: '#dc3545' },
  success: { backgroundColor: '#d3f9d8', color: '#2b8a3e' },
  
  menuContainer: { flex: 1, backgroundColor: '#f8f9fa' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#ececec' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#212529', flex: 1, textAlign: 'center', marginHorizontal: 8 },
  cartButton: { backgroundColor: '#ff4757', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 6 },
  cartBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  utilHeaderActionsRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  circleToggleBtn: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: '#edf2f7', paddingHorizontal: 8, paddingVertical: 6, borderRadius: 6 },
  toggleBtnLabel: { fontSize: 11, fontWeight: 'bold', color: '#4a5568' },
  logoutButton: { backgroundColor: '#212529', padding: 8, borderRadius: 6 },
  logoutText: { color: '#fff', fontWeight: '600' },
  
  listContainer: { padding: 16, paddingBottom: 80 },
  menuCard: { backgroundColor: '#fff', borderRadius: 14, marginBottom: 18, overflow: 'hidden', elevation: 3 },
  foodImage: { width: '100%', height: 170 },
  foodDetails: { padding: 16 },
  foodName: { fontSize: 18, fontWeight: 'bold', color: '#212529' },
  foodDescription: { fontSize: 13, color: '#718096', marginTop: 4, marginBottom: 14, lineHeight: 18 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  foodPrice: { fontSize: 18, fontWeight: 'bold', color: '#ff4757' },
  addcartBtn: { backgroundColor: '#212529', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  addcartText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  
  modalOverlayContainer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  bottomModifierSheet: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '85%', paddingBottom: 30 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderColor: '#f1f3f5' },
  sheetTitle: { fontSize: 17, fontWeight: 'bold', color: '#212529' },
  closeSheetIcon: { backgroundColor: '#f1f3f5', padding: 6, borderRadius: 20 },
  customisingTargetLabel: { fontSize: 14, color: '#718096', marginTop: 16, marginBottom: 4 },
  instructionText: { fontSize: 12, color: '#a0aec0', marginBottom: 16, lineHeight: 16 },
  modifierRowCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f7fafc', padding: 14, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#edf2f7' },
  activeModifierCard: { backgroundColor: '#fff5f5', borderColor: '#feb2b2' },
  modLabelText: { fontSize: 15, fontWeight: '600', color: '#2d3748' },
  activeModLabelText: { color: '#ff4757' },
  modDescriptionText: { fontSize: 12, color: '#718096', marginTop: 2, lineHeight: 16 },
  checkboxAnchor: { width: 18, height: 18, borderWidth: 2, borderColor: '#cbd5e0', borderRadius: 5, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  checkboxAnchorChecked: { backgroundColor: '#ff4757', borderColor: '#ff4757' },
  textareaTitleLabel: { fontSize: 14, fontWeight: 'bold', color: '#2d3748', marginTop: 12, marginBottom: 8 },
  medicalNotesTextArea: { borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 10, padding: 12, fontSize: 14, minHeight: 70, textAlignVertical: 'top', backgroundColor: '#f7fafc', marginBottom: 20 },
  submitCustomisedBtn: { backgroundColor: '#ff4757', paddingVertical: 14, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  submitCustomisedText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  
  modalContainer: { flex: 1, backgroundColor: '#fff' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderColor: '#e2e8f0' },
  modalTitle: { fontSize: 18, fontWeight: 'bold' },
  closeBtn: { backgroundColor: '#718096', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  closeBtnText: { color: '#fff', fontWeight: 'bold' },
  cartItemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderColor: '#edf2f7' },
  cartItemName: { fontSize: 15, fontWeight: '600', color: '#2d3748' },
  modsSummaryIndicatorText: { fontSize: 12, color: '#e53e3e', fontWeight: '500', marginTop: 2 },
  cartItemPrice: { fontSize: 14, fontWeight: 'bold', color: '#ff4757', marginTop: 4 },
  removeBtn: { backgroundColor: '#fff5f5', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6, borderWidth: 1, borderColor: '#fed7d7' },
  removeBtnText: { color: '#e53e3e', fontWeight: 'bold', fontSize: 12 },
  emptycartText: { textAlign: 'center', marginTop: 40, color: '#a0aec0', fontSize: 15 },
  checkoutFooter: { padding: 16, borderTopWidth: 1, borderColor: '#e2e8f0', backgroundColor: '#fff' },
  addressInput: { borderWidth: 1, borderColor: '#cbd5e0', borderRadius: 8, padding: 12, marginBottom: 12, fontSize: 15 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  totalLabel: { fontSize: 16, fontWeight: 'bold' },
  totalValue: { fontSize: 18, fontWeight: 'bold', color: '#ff4757' },
  checkoutBtn: { backgroundColor: '#38a169', paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  checkoutText: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  
  orderCard: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 14, elevation: 2, borderWidth: 1, borderColor: '#edf2f7' },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  orderId: { fontWeight: 'bold', color: '#4a5568' },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  orderDetails: { color: '#718096', fontSize: 13, marginBottom: 6 },
  orderTotal: { fontWeight: 'bold', fontSize: 15, color: '#ff4757' },
  
  floatingTrackBannerBar: { position: 'absolute', bottom: 16, left: 16, right: 16, backgroundColor: '#212529', padding: 14, borderRadius: 10, alignItems: 'center', elevation: 5 },
  floatingTrackText: { color: '#fff', fontWeight: 'bold', fontSize: 14 }
});
