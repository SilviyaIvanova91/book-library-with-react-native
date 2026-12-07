import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import useAuth from "../context/auth-context/useAuth";
import { homeColors as colors } from "../theme";

export default function ProfileScreen() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigation = useNavigation();

  const fullName = user?.user_metadata?.full_name || "Book Lover";

  const email = user?.email || "No email available";

  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  const navigateToTab = (screen) => {
    navigation.getParent()?.navigate(screen);
  };

  const handleLogout = async () => {
    await logout();
  };

  const MenuItem = ({ icon, title, subtitle, onPress, color }) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.menuIcon, { backgroundColor: color }]}>
        <Ionicons name={icon} size={21} color={colors.primaryDark} />
      </View>

      <View style={styles.menuInfo}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSubtitle}>{subtitle}</Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color="#A0A0A0" />
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Profile</Text>
          <Text style={styles.headerSubtitle}>Your personal reading space</Text>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons name="book-outline" size={24} color={colors.primary} />
        </View>
      </View>

      {isAuthenticated ? (
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>

          <Text style={styles.name}>{fullName}</Text>
          <Text style={styles.email}>{email}</Text>

          <View style={styles.memberBadge}>
            <Ionicons name="book" size={13} color={colors.primaryDark} />
            <Text style={styles.memberText}>BOOK CLUB MEMBER</Text>
          </View>
        </View>
      ) : (
        <View style={styles.profileCard}>
          <Ionicons
            name="person-circle-outline"
            size={65}
            color={colors.primary}
          />
          <Text style={styles.name}>Welcome, Book Lover!</Text>
          <Text style={styles.email}>
            Log in to manage your personal library.
          </Text>

          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => navigation.navigate("Auth")}
          >
            <Text style={styles.loginButtonText}>Login / Register</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.quoteCard}>
        <View style={styles.quoteIcon}>
          <Ionicons name="sparkles" size={23} color="#FFFFFF" />
        </View>

        <View style={styles.quoteContent}>
          <Text style={styles.quoteTitle}>Every book opens a new world.</Text>
          <Text style={styles.quoteSubtitle}>
            Keep exploring, keep reading!
          </Text>
        </View>

        <Ionicons
          name="book"
          size={38}
          color="#FFFFFF"
          style={{ opacity: 0.8 }}
        />
      </View>

      <Text style={styles.sectionTitle}>MY LIBRARY</Text>

      <View style={styles.menuCard}>
        {isAuthenticated && (
          <>
            <View style={styles.separator} />
            <MenuItem
              icon="add-circle-outline"
              title="Add a Book"
              subtitle="Add a new story to your library"
              color="#E5F5F1"
              onPress={() => navigation.navigate("AddBookScreen")}
            />
            <View style={styles.separator} />
          </>
        )}
        <MenuItem
          icon="heart-outline"
          title="My Wishlist"
          subtitle="Books you've saved"
          color="#FCE9E8"
          onPress={() => navigation.navigate("WishlistScreen")}
        />

        <View style={styles.separator} />

        <MenuItem
          icon="cart-outline"
          title="My Cart"
          subtitle="Continue your shopping"
          color="#E5F3F0"
          onPress={() => navigateToTab("Cart")}
        />
      </View>

      {isAuthenticated && (
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.7}
        >
          <Ionicons name="log-out-outline" size={21} color="#E56F6B" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.footer}>Made for people who love stories. ❤️</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 27,
    fontWeight: "800",
    color: colors.text,
  },
  headerSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 5,
  },
  headerIcon: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: "#E5F3F0",
    alignItems: "center",
    justifyContent: "center",
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    alignItems: "center",
    padding: 24,
    marginBottom: 20,
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 30,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  avatarText: {
    fontSize: 29,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  name: {
    fontSize: 21,
    fontWeight: "800",
    color: colors.text,
  },
  email: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 6,
  },
  memberBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#E5F3F0",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 15,
  },
  memberText: {
    fontSize: 10,
    fontWeight: "800",
    color: colors.primaryDark,
    letterSpacing: 0.5,
  },
  quoteCard: {
    backgroundColor: colors.primary,
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
    gap: 12,
  },
  quoteIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  quoteContent: {
    flex: 1,
  },
  quoteTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  quoteSubtitle: {
    color: "#E8F7F4",
    fontSize: 11,
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 12,
    letterSpacing: 0.8,
  },
  menuCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 15,
    marginBottom: 25,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },
  menuIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  menuInfo: {
    flex: 1,
    marginLeft: 13,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },
  menuSubtitle: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 4,
  },
  separator: {
    height: 1,
    backgroundColor: "#F1EFEB",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingVertical: 16,
    backgroundColor: "#FCE9E8",
    borderRadius: 14,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#E56F6B",
  },
  footer: {
    textAlign: "center",
    color: "#A0A0A0",
    fontSize: 11,
    marginTop: 22,
  },
  loginButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 15,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
