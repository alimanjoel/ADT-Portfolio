import { useCallback, useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { RootStackParamList } from '../navigation/types';
import { getStudent, type Student } from '../storage';
import { styles } from '../styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [savedStudent, setSavedStudent] = useState<Student | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadSavedStudent();
    }, [])
  );

  async function loadSavedStudent() {
    try {
      const student = await getStudent();
      setSavedStudent(student);
    } catch {
      setSavedStudent(null);
    }
  }

  const imageSource = savedStudent?.profileImage
    ? { uri: savedStudent.profileImage }
    : require('../assets/profile.jpg');

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.heroSmall}>Saint Michael's College of Iligan Inc.</Text>
          <Text style={styles.heroTitle}>MY.SMC Portal</Text>
          <Text style={styles.heroText}>
            Quezon Avenue, Iligan City, 9200, Philippines
          </Text>
        </View>

        <View style={styles.card}>
          <Image source={imageSource} style={styles.profileImage} />

          <Text style={styles.cardTitle}>Student Registration App</Text>
          <Text style={styles.cardText}> Be a Michaelite!
            
          </Text>

          <Pressable
            onPress={() => navigation.navigate('Register')}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>
              {savedStudent ? 'Edit Registration' : 'Register Student'}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate('SavedInfo')}
            style={({ pressed }) => [
              styles.button,
              styles.darkButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>View Student Lists</Text>
          </Pressable>
        </View>

        {savedStudent && (
          <View style={styles.savedPreview}>
            <Text style={styles.savedPreviewLabel}>SAVED ON THIS DEVICE</Text>
            <Text style={styles.savedPreviewName}>{savedStudent.fullName}</Text>
            <Text style={styles.savedPreviewText}>
              {savedStudent.studentId} • {savedStudent.course}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
