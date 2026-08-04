import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { ImageSourcePropType } from "react-native";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import type { RootStackParamList } from "../navigation/types";
import { student } from "../studentData";
import { styles } from "../styles";

type Props = NativeStackScreenProps<RootStackParamList, "Home"> & {
  profileImage: ImageSourcePropType;
};

export default function HomeScreen({ navigation, profileImage }: Props) {
  return (
    <SafeAreaView style={styles.screen} edges={["bottom"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.smallText}>MY.SMC STUDENT PORTAL</Text>
          <Text style={styles.heroTitle}>Welcome Back</Text>
          <Text style={styles.heroText}>
            View your profile and contact information.
          </Text>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.row}>
            <Image source={profileImage} style={styles.avatar} />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{student.name}</Text>
              <Text style={styles.course}>
                {student.course} • {student.yearLevel}
              </Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Menu</Text>

        <View style={styles.menuGrid}>
          <Pressable
            onPress={() => navigation.navigate("Profile")}
            style={({ pressed }) => [
              styles.menuCard,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.menuIcon}>👤</Text>
            <Text style={styles.menuTitle}>Profile</Text>
            <Text style={styles.menuText}>View student information.</Text>
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate("About")}
            style={({ pressed }) => [
              styles.menuCard,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.menuIcon}>ℹ️</Text>
            <Text style={styles.menuTitle}>About</Text>
            <Text style={styles.menuText}>Learn about the app.</Text>
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate("Contact")}
            style={({ pressed }) => [
              styles.menuCard,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.menuIcon}>✉️</Text>
            <Text style={styles.menuTitle}>Contact</Text>
            <Text style={styles.menuText}>View contact details.</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
