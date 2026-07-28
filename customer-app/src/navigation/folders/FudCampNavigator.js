import React, { useMemo } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useThemeStore } from '../../context/ThemeStore';

// Screen Declarations
import FudCampFeed from '../../screens/02_fudcamp/FudCampFeed';
import FudCampPost from '../../screens/02_fudcamp/FudCampPost';
import FlavorSlider from '../../screens/02_fudcamp/FlavorSlider';
import PostChat from '../../screens/02_fudcamp/PostChat';
import ChatExpiry from '../../screens/02_fudcamp/ChatExpiry';
import PostMap from '../../screens/02_fudcamp/PostMap';
import TrendingTag from '../../screens/02_fudcamp/TrendingTag';
import FoodBattle from '../../screens/02_fudcamp/FoodBattle';
import Leaderboard from '../../screens/02_fudcamp/Leaderboard';
import FudCampAlert from '../../screens/02_fudcamp/FudCampAlert';
import ReportContent from '../../screens/02_fudcamp/ReportContent';

const Stack = createNativeStackNavigator();

export default function FudCampNavigator() {
  const currentTheme = useThemeStore((state) => state.currentTheme);

  const screenOptions = useMemo(() => {
    return {
      headerShown: true,
      headerStyle: {
        backgroundColor: currentTheme?.background ?? '#FFFFFF',
        elevation: 0,
        shadowOpacity: 0,
        borderBottomWidth: 1,
        borderBottomColor: currentTheme?.border ?? 'rgba(0, 0, 0, 0.05)',
      },
      headerTitleStyle: {
        fontFamily: 'System',
        fontWeight: '700',
        fontSize: 16,
        color: currentTheme?.text ?? '#000000',
      },
      headerTintColor: currentTheme?.primary ?? '#FF6B00',
      contentStyle: {
        backgroundColor: currentTheme?.background ?? '#FAFAFA',
      },
      animation: 'slide_from_right',
    };
  }, [currentTheme]);

  return (
    <Stack.Navigator screenOptions={screenOptions} initialRouteName="FudCampFeed">
      <Stack.Screen 
        name="FudCampFeed" 
        component={FudCampFeed} 
        options={{ title: 'Global Live Feed' }}
      />
      <Stack.Screen 
        name="FudCampPost" 
        component={FudCampPost} 
        options={{ title: 'Create Flash Post' }}
      />
      <Stack.Screen 
        name="FlavorSlider" 
        component={FlavorSlider} 
        options={{ title: 'Flavor Balancing' }}
      />
      <Stack.Screen 
        name="PostChat" 
        component={PostChat} 
        options={{ title: 'Real-Time Thread' }}
      />
      <Stack.Screen 
        name="ChatExpiry" 
        component={ChatExpiry} 
        options={{ title: 'Data Retention Protocol', presentation: 'transparentModal' }}
      />
      <Stack.Screen 
        name="PostMap" 
        component={PostMap} 
        options={{ title: 'Geographical Index' }}
      />
      <Stack.Screen 
        name="TrendingTag" 
        component={TrendingTag} 
        options={{ title: 'Trending Sub-Funnels' }}
      />
      <Stack.Screen 
        name="FoodBattle" 
        component={FoodBattle} 
        options={{ title: 'Merchant Matrix Face-Off' }}
      />
      <Stack.Screen 
        name="Leaderboard" 
        component={Leaderboard} 
        options={{ title: 'Top Validated Critics' }}
      />
      <Stack.Screen 
        name="FudCampAlert" 
        component={FudCampAlert} 
        options={{ title: 'Feed Subsystem Alerts' }}
      />
      <Stack.Screen 
        name="ReportContent" 
        component={ReportContent} 
        options={{ title: 'Audit Report Submission' }}
      />
      
    </Stack.Navigator>
  );
}
