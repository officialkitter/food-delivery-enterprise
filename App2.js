import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, SafeAreaView, ActivityIndicator, FlatList, Image, Modal, ScrollView, Alert } from 'react-native';
import { HeartPulse, Check, X, ShoppingBag } from 'lucide-react-native';
import API_URL from './config';
import { AppProvider, useApp } from './src/context/AppContext';
import { registerForPushNotificationsAsync } from './registerForPushNotificationsAsync';

function MainAppScreen() {
  const { user, setUser, language, setLanguage, currency, setCurrency, cartItems, setCartItems, orders, setOrders, t, formatPrice } = useApp();

  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', isError: false });

  const [menuItems, setMenuItems] = useState([]);
  const [menuLoading, setMenuLoading] = useState(false);
  const [cartVisible, setCartVisible] = useState(false);
  const [address, setAddress] = useState('');
  const [viewingOrders, setViewingOrders] = useState(false);

  // Customization States
  const [selectedItem, setSelectedItem] = useState(null); 
  const [modifierVisible, setModifierVisible] = useState(false); 
  const [selectedMods, setSelectedMods] = useState([]); 
  const [medicalNotes, setMedicalNotes] = useState(''); 

  const MEDICAL_MODIFIERS = [
    { id: 'no_salt', label: language === 'sw' ? 'Bila Chumvi ya Ziada' : 'No Added Salt', description: language === 'sw' ? 'Inatayarishwa bila kuongeza chumvi au viungo vyenye sodiamu.' : 'Prepared with zero added sodium or seasoning salts.' },
    { id: 'no_sugar', label: language === 'sw' ? 'Bila Sukari Iliyoongezwa' : 'Zero Sugar Added', description: language === 'sw' ? 'Inabadilisha sukari na mbadala wa asili wenye afya.' : 'Substitutes sugars with low-glycemic, natural alternatives.' },
    { id: 'gluten_free', label: language === 'sw' ? 'Isiyo na Gluten' : 'Gluten-Free Kitchen Prep', description: language === 'sw' ? 'Inapikwa kwa kutumia vyombo maalum kutenganisha vizio.' : 'Cooked using dedicated pans to isolate wheat allergens.' }
  ];

  useEffect(() => {
    if (user) {
      fetchMenu();
      fetchCartCount();
      fetchOrders();
    }
  }, [user]);

  const toggleLanguage = async () => {
    const nextLang = language === 'sw' ? 'en' : 'sw';
    setLanguage(nextLang);
    if (user) {
      await fetch(`${API_URL}/api/user/settings`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, language: nextLang })
      });
    }
  };

  const toggleCurrency = async () => {
    const nextCurr = currency === 'TZS' ? 'USD' : 'TZS';
    setCurrency(nextCurr);
    if (user) {
      await fetch(`${API_URL}/api/user/settings`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, currency: nextCurr })
      });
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

  const fetchCartCount = async () => {
    if (!user) return;
    try {
      const response = await fetch(`${API_URL}/api/cart/${user.id}`);
      const data = await response.json();
      if (response.ok) setCartItems(data);
    } catch (error) {
      console.error(error.message);
    }
  };

  const fetchCartDetails = async () => {
    try {
      const response = await fetch(`${API_URL}/api/cart/${user.id}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setCartItems(data);
      setCartVisible(true);
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      const response = await fetch(`${API_URL}/api/cart/remove/${cartItemId}`, { method: 'DELETE' });
      if (!response.ok) throw new Error("Failed delete");
      setCartItems((prev) => prev.filter(item => item.id !== cartItemId));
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

  const addToCartWithCustomizations = async () => {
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
      if (!response.ok) throw new Error("Cart add failed");
      
      setModifierVisible(false);
      fetchCartCount();
      Alert.alert(language === 'sw' ? 'Mafanikio' : 'Success', t('success_basket'));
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
          customerLat: -6.792550, // Test Coordinates Centered around Dar
          customerLon: 39.248800 
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      Alert.alert(language === 'sw' ? 'Imefanikiwa' : 'Success', t('success_checkout'));
      setAddress('');
      setCartItems([]);
      setCartVisible(false);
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
    const subtotal = cartItems.reduce((sum, item) => sum + (currency === 'USD' ? item.menu_items.price_usd : item.menu_items.price_tzs) * item.quantity, 0);
    return currency === 'USD' ? `$${subtotal.toFixed(2)}` : `TSh ${subtotal.toLocaleString()}`;
  };

  const handleAuth = async () => {
    if (!email || !password || (!isLogin && !fullName)) {
      setMessage({ text: 'Fill all inputs', isError: true });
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
        // Setup Push Notifications
        const token = await registerForPushNotificationsAsync();
        if (token) {
          await fetch(`${API_URL}/api/auth/push-token`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: data.user.id, token })
          });
        }
      } else {
        setMessage({ text: 'Success! Please log in.', isError: false });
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
        {/* LOCALIZATION & APP CONTROLS TOP BAR */}
        <View style={styles.topSelectorBar}>
          <TouchableOpacity style={styles.toggleChip} onPress={toggleLanguage}>
            <Text style={styles.toggleChipText}>🌍 {language === 'sw' ? 'Kiswahili' : 'English'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.toggleChip} onPress={toggleCurrency}>
            <Text style={styles.toggleChipText}>💰 {currency}</Text>
          </TouchableOpacity>
        </View>

        {/* TOP HEADER MENU NAVIGATION BAR */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.cartButton} onPress={fetchCartDetails}>
            <Text style={styles.cartBtnText}>🛒 {t('basket')} ({cartItems.length})</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{viewingOrders ? t('orders') : t('discover')}</Text>
          <TouchableOpacity style={styles.logoutButton} onPress={() => viewingOrders ? setViewingOrders(false) : setUser(null)}>
            <Text style={styles.logoutText}>{viewingOrders ? t('back') : t('logout')}</Text>
          </TouchableOpacity>
        </View>

        {/* APP VIEWS SECTION */}
        {viewingOrders ? (
          <FlatList
            data={orders}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ padding: 16 }}
            ListEmptyComponent={<Text style={styles.emptyCartText}>{t('no_orders')}</Text>}
            renderItem={({ item }) => (
              <View style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <Text style={styles.orderId}>ID: ...{item.id.slice(-6).toUpperCase()}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: item.status === 'pending' ? '#fff3cd' : '#d4edda' }]}>
                    <Text style={{ fontWeight: 'bold', color: item.status === 'pending' ? '#856404' : '#155724' }}>{item.status.toUpperCase()}</Text>
                  </View>
                </View>
                <Text style={styles.orderDetails}>📍 {item.delivery_address}</Text>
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
                      <TouchableOpacity style={styles.addCartBtn} onPress={() => handleOpenModifiers(item)}>
                        <Text style={styles.addCartText}>{t('customize')}</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            />
          )
        )}

        {/* BOTTOM OPTIONAL CUSTOMIZER MODAL SHEET */}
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
                <Text style={styles.customisingTargetLabel}>{language === 'sw' ? 'Chakula:' : 'Dish:'} <Text style={{ color: '#212529', fontWeight: 'bold' }}>{language === 'sw' ? selectedItem?.name_sw : selectedItem?.name_en}</Text></Text>
                <Text style={styles.instructionText}>{t('instructionText')}</Text>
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
                <TextInput style={styles.medicalNotesTextArea} placeholder={t('notes_placeholder')} multiline numberOfLines={3} value={medicalNotes} onChangeText={setMedicalNotes} />
                <TouchableOpacity style={styles.submitCustomisedBtn} onPress={addToCartWithCustomizations}>
                  <Text style={styles.submitCustomisedText}>{t('lock_recipe')}</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* ACTIVE CART BASKET MODAL OVERLAY */}
        <Modal visible={cartVisible} animationType="slide">
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t('basket')}</Text>
              <TouchableOpacity style={styles.closeBtn} onPress={() => setCartVisible(false)}>
                <Text style={styles.closeBtnText}>{t('back')}</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={cartItems}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ padding: 20 }}
              ListEmptyComponent={<Text style={styles.emptyCartText}>{t('empty_basket')}</Text>}
              renderItem={({ item }) => (
                <View style={styles.cartItemRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cartItemName}>{language === 'sw' ? item.menu_items.name_sw : item.menu_items.name_en} (x{item.quantity})</Text>
                    <Text style={styles.cartItemPrice}>{formatPrice(item.menu_items.price_tzs, item.menu_items.price_usd)}</Text>
                  </View>
                  <TouchableOpacity style={styles.removeBtn} onPress={() => removeFromCart(item.id)}>
                    <Text style={styles.removeBtnText}>X</Text>
                  </TouchableOpacity>
                </View>
              )}
            />
            {cartItems.length > 0 && (
              <View style={styles.checkoutFooter}>
                <TextInput style={styles.addressInput} placeholder={t('address_placeholder')} value={address} onChangeText={setAddress} />
                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>{t('grand_total')}:</Text>
                  <Text style={styles.totalValue}>{calculateTotal()}</Text>
                </View>
                <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
                  <Text style={styles.checkoutText}>{t('checkout')}</Text>
                </TouchableOpacity>
              </View>
            )}
          </SafeAreaView>
        </Modal>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topSelectorBar}>
        <TouchableOpacity style={styles.toggleChip} onPress={toggleLanguage}>
          <Text style={styles.toggleChipText}>🌍 {language === 'sw' ? 'Kiswahili' : 'English'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toggleChip} onPress={toggleCurrency}>
          <Text style={styles.toggleChipText}>💰 {currency}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>{isLogin ? t('welcome') : t('signup')}</Text>
        {message.text ? <Text style={[styles.message, message.isError ? styles.error : styles.success]}>{message.text}</Text> : null}
        {!isLogin && <TextInput style={styles.input} placeholder="Full Name" value={fullName} onChangeText={setFullName} autoCapitalize="words" />}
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
  topSelectorBar: { flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 20, gap: 10, marginBottom: 10 },
  toggleChip: { backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#dee2e6', elevation: 1 },
  toggleChipText: { fontSize: 13, fontWeight: 'bold', color: '#495057' },
  card: { width: '85%', alignSelf: 'center', backgroundColor: '#fff', padding: 24, borderRadius: 12, elevation: 3 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#212529' },
  input: { borderBottomWidth: 1, borderColor: '#dee2e6', paddingVertical: 10, marginBottom: 16, fontSize: 16 },
  button: { backgroundColor: '#ff4757', paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  switchLink: { marginTop: 20, alignItems: 'center' },
  switchText: { color: '#495057', fontSize: 14 },
  message: { fontSize: 14, padding: 10, borderRadius: 6, marginBottom: 15, textAlign: 'center' },
  error: { backgroundColor: '#ffe3e3', color: '#dc3545' },
  success: { backgroundColor: '#d3f9d8', color: '#2b8a3e' },
  menuContainer: { flex: 1, backgroundColor: '#f8f9fa' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#ececec' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#212529' },
  cartButton: { backgroundColor: '#ff4757', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  cartBtnText: { color: '#fff', fontWeight: 'bold' },
  logoutButton: { backgroundColor: '#e2e8f0', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  logoutText: { color: '#4a5568', fontWeight: '600' },
  listContainer: { padding: 16 },
  menuCard: { backgroundColor: '#fff', borderRadius: 12, marginBottom: 16, overflow: 'hidden', elevation: 2 },
  foodImage: { width: '100%', height: 160 },
  foodDetails: { padding: 16 },
  foodName: { fontSize: 18, fontWeight: 'bold', color: '#212529' },
  foodDescription: { fontSize: 14, color: '#6c757d', marginTop: 4, marginBottom: 12 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  foodPrice: { fontSize: 16, fontWeight: 'bold', color: '#ff4757' },
  addCartBtn: { backgroundColor: '#212529', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 6 },
  addCartText: { color: '#fff', fontWeight: 'bold' },
  modalOverlayContainer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  bottomModifierSheet: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '85%', paddingBottom: 30 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderColor: '#f1f3f5' },
  sheetTitle: { fontSize: 16, fontWeight: 'bold', color: '#212529' },
  closeSheetIcon: { backgroundColor: '#f1f3f5', padding: 6, borderRadius: 20 },
  customisingTargetLabel: { fontSize: 14, color: '#6c757d', marginTop: 16, marginBottom: 4 },
  instructionText: { fontSize: 12, color: '#adb5bd', marginBottom: 16, paddingHorizontal: 2 },
  modifierRowCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f8f9fa', padding: 14, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: '#f1f3f5' },
  activeModifierCard: { backgroundColor: '#fff5f5', borderColor: '#ffccd5' },
  modLabelText: { fontSize: 15, fontWeight: '600', color: '#343a40' },
  activeModLabelText: { color: '#ff4757' },
  modDescriptionText: { fontSize: 12, color: '#6c757d', marginTop: 2 },
  checkboxAnchor: { width: 20, height: 20, borderWidth: 2, borderColor: '#ced4da', borderRadius: 6, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  checkboxAnchorChecked: { backgroundColor: '#ff4757', borderColor: '#ff4757' },
  textareaTitleLabel: { fontSize: 15, fontWeight: 'bold', color: '#343a40', marginTop: 12, marginBottom: 8 },
  medicalNotesTextArea: { borderWidth: 1, borderColor: '#dee2e6', borderRadius: 10, padding: 12, fontSize: 14, minHeight: 70, textAlignVertical: 'top', backgroundColor: '#f8f9fa', marginBottom: 20 },
  submitCustomisedBtn: { backgroundColor: '#ff4757', paddingVertical: 14, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  submitCustomisedText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  modalContainer: { flex: 1, backgroundColor: '#fff' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderColor: '#eee' },
  modalTitle: { fontSize: 20, fontWeight: 'bold' },
  closeBtn: { backgroundColor: '#6c757d', padding: 8, borderRadius: 6 },
  closeBtnText: { color: '#fff', fontWeight: 'bold' },
  cartItemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderColor: '#f1f3f5' },
  cartItemName: { fontSize: 16, fontWeight: '600', color: '#333' },
  cartItemPrice: { fontSize: 14, fontWeight: 'bold', color: '#ff4757', marginTop: 4 },
  removeBtn: { backgroundColor: '#ffe3e3', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  removeBtnText: { color: '#dc3545', fontWeight: 'bold', fontSize: 13 },
  emptyCartText: { textAlign: 'center', marginTop: 40, color: '#888', fontSize: 16 },
  checkoutFooter: { padding: 20, borderTopWidth: 1, borderColor: '#eee' },
  addressInput: { borderWidth: 1, borderColor: '#dee2e6', borderRadius: 8, padding: 12, marginBottom: 15, fontSize: 16 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  totalLabel: { fontSize: 18, fontWeight: 'bold' },
  totalValue: { fontSize: 20, fontWeight: 'bold', color: '#ff4757' },
  checkoutBtn: { backgroundColor: '#2b8a3e', paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  checkoutText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  orderCard: { backgroundColor: '#fff', padding: 16, borderRadius: 10, marginBottom: 12, elevation: 1 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  orderId: { fontWeight: 'bold', color: '#495057' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 4 },
  orderDetails: { color: '#6c757d', marginBottom: 6 },
  orderTotal: { fontWeight: 'bold', fontSize: 16, color: '#ff4757' }
});
