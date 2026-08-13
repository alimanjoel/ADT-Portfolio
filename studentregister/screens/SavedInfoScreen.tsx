import { useCallback, useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { RootStackParamList } from '../navigation/types';
import { deleteStudent, getStudent, type Student } from '../storage';
import { styles } from '../styles';

type Props = NativeStackScreenProps<RootStackParamList, 'SavedInfo'>;

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

export default function SavedInfoScreen({ navigation }: Props) {
  const [student, setStudent] = useState<Student | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadStudent();
    }, [])
  );

  async function loadStudent() {
    try {
      const savedStudent = await getStudent();
      setStudent(savedStudent);
    } catch {
      Alert.alert('Error', 'Could not retrieve the saved information.');
    }
  }

  function confirmDelete() {
    Alert.alert('Delete Student', 'Delete the saved student information?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: handleDelete },
    ]);
  }

  async function handleDelete() {
    try {
      await deleteStudent();
      setStudent(null);
      Alert.alert('Deleted', 'Saved student information was deleted.');
    } catch {
      Alert.alert('Error', 'Could not delete the saved information.');
    }
  }

  if (!student) {
    return (
      <SafeAreaView style={styles.screen} edges={['bottom']}>
        <View style={styles.content}>
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📄</Text>
            <Text style={styles.emptyTitle}>No Saved Information</Text>
            <Text style={styles.emptyText}>
              Register a student first. The saved information will appear here.
            </Text>

            <Pressable
              onPress={() => navigation.navigate('Register')}
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>Register Student</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const imageSource = student.profileImage
    ? { uri: student.profileImage }
    : require('../assets/profile.jpg');

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.infoHeader}>
          <Image source={imageSource} style={styles.profileImage} />
          <Text style={styles.infoName}>{student.fullName}</Text>
          <Text style={styles.infoCourse}>{student.course}</Text>

          <View style={styles.savedBadge}>
            <Text style={styles.savedBadgeText}>Saved on Device</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Detail label="Full Name" value={student.fullName} />
          <Detail label="Student ID" value={student.studentId} />
          <Detail label="Course" value={student.course} />
          <Detail label="Year Level" value={student.yearLevel} />
          <Detail label="Email Address" value={student.email} />
          <Detail label="Contact Number" value={student.contactNumber} />

          <Pressable
            onPress={() => navigation.navigate('Register')}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Edit Information</Text>
          </Pressable>

          <Pressable
            onPress={confirmDelete}
            style={({ pressed }) => [
              styles.button,
              styles.redButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Delete Stored Data</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
