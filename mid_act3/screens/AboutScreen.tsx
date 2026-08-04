import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { styles } from "../styles";

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={["bottom"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>About</Text>
          <Text style={styles.pageText}>MY.SMC PORTAL</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>About the App</Text>
          <Text style={styles.paragraph}>
            This application is designed for Saint Michael’s College students to
            easily view their profile, school, and contact information through a
            simple mobile interface.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
