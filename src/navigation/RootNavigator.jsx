import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TabNavigator from "./TabNavigator";
import BookDetailsScreen from "../screens/BookDetailsScreen";
import CatalogScreen from "../screens/CatalogScreen";
import CartScreen from "../screens/CartScreen";
import CheckoutScreen from "../screens/CheckoutScreen";
import AddBookScreen from "../screens/AddBookScreen";
import EditBookScreen from "../screens/EditBookScreen";
import { PinchZoom } from "../components/PinchZoom";

export default function RootNavigator() {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenLayout={({ children }) => <PinchZoom>{children}</PinchZoom>}
    >
      <Stack.Screen
        name="Main"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CatalogScreen"
        component={CatalogScreen}
        options={{ title: "Search Results" }}
      />
      <Stack.Screen
        name="BookDetails"
        component={BookDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CartMain"
        component={CartScreen}
        options={{ title: "Cart" }}
      />
      <Stack.Screen
        name="Checkout"
        component={CheckoutScreen}
        options={{ title: "Checkout" }}
      />
      <Stack.Screen
        name="AddBookScreen"
        component={AddBookScreen}
        options={{ title: "Create Book" }}
      />
      <Stack.Screen
        name="EditBookScreen"
        component={EditBookScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
