import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { student } from '../studentData';
import { styles } from '../styles';

export default function ContactScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>Contact</Text>
          <Text style={styles.pageText}>Student contact information</Text>
        </View>

        <View style={styles.contactGrid}>
          <View style={styles.contactCard}>
            <Text style={styles.contactIcon}>✉️</Text>
            <Text style={styles.contactLabel}>Email</Text>
            <Text style={styles.contactValue}>{student.email}</Text>
          </View>

          <View style={styles.contactCard}>
            <Text style={styles.contactIcon}>📞</Text>
            <Text style={styles.contactLabel}>Phone</Text>
            <Text style={styles.contactValue}>{student.phone}</Text>
          </View>

          <View style={styles.contactCard}>
            <Text style={styles.contactIcon}>🏫</Text>
            <Text style={styles.contactLabel}>School</Text>
            <Text style={styles.contactValue}>{student.school}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
