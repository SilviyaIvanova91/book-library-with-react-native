import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "react-native";
import RootNavigator from "./navigation/RootNavigator";
import { BookProvider } from "./context/BookContext";
import CartProvider from "./context/cart-context/CartProvider";
import AuthProvider from "./context/auth-context/AuthProvider";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#FBF7F1" />
      <GestureHandlerRootView style={{ flex: 1 }}>
        <AuthProvider>
          <CartProvider>
            <BookProvider>
              <NavigationContainer>
                <RootNavigator />
              </NavigationContainer>
            </BookProvider>
          </CartProvider>
        </AuthProvider>
      </GestureHandlerRootView>
    </>
  );
}
