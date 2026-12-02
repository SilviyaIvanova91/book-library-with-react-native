import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

const categories = [
  "Fantasy",
  "Adventure",
  "Romance",
  "Mystery",
  "Thriller",
  "Science Fiction",
  "Fiction",
  "Non-Fiction",
  "Horror",
  "Biography",
  "History",
  "Young Adult",
  "Children",
  "Poetry",
  "Classics",
];

export default function CategoryDropdown({ value, onChange }) {
  const [visible, setVisible] = useState(false);

  const handleSelect = (category) => {
    onChange(category);
    setVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Category *</Text>

      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setVisible(true)}
        activeOpacity={0.8}
      >
        <Text style={[styles.selectedText, !value && styles.placeholder]}>
          {value || "Select book category"}
        </Text>

        <Ionicons name="chevron-down" size={20} color="#3CA495" />
      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <TouchableOpacity
            style={styles.backdrop}
            activeOpacity={1}
            onPress={() => setVisible(false)}
          />

          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>Choose Category</Text>
                <Text style={styles.modalSubtitle}>
                  Select a genre for your book
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => setVisible(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={22} color="#555" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={categories}
              keyExtractor={(item) => item}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => {
                const selected = value === item;

                return (
                  <TouchableOpacity
                    style={[
                      styles.categoryItem,
                      selected && styles.selectedItem,
                    ]}
                    onPress={() => handleSelect(item)}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        selected && styles.selectedCategoryText,
                      ]}
                    >
                      {item}
                    </Text>

                    {selected && (
                      <Ionicons
                        name="checkmark-circle"
                        size={21}
                        color="#3CA495"
                      />
                    )}
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 17,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#444",
    marginBottom: 8,
  },
  dropdown: {
    backgroundColor: "#FBF9F6",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  selectedText: {
    fontSize: 14,
    color: "#333",
  },
  placeholder: {
    color: "#A6A6A6",
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.35)",
    padding: 25,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modalContent: {
    width: "100%",
    maxHeight: "75%",
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#263B39",
  },
  modalSubtitle: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  closeButton: {
    backgroundColor: "#F5F5F5",
    padding: 7,
    borderRadius: 10,
  },
  categoryItem: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  selectedItem: {
    backgroundColor: "#E5F5F1",
  },
  categoryText: {
    fontSize: 15,
    color: "#444",
  },
  selectedCategoryText: {
    color: "#247F75",
    fontWeight: "600",
  },
});
