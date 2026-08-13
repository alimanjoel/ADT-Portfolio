import { useCallback, useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system/legacy';

import type { RootStackParamList } from '../navigation/types';
import {
  getStudent,
  saveStudent,
  type Student,
} from '../storage';
import { styles } from '../styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [course, setCourse] = useState('');
  const [yearLevel, setYearLevel] = useState('');
  const [email, setEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [profileImage, setProfileImage] = useState('');

  useFocusEffect(
    useCallback(() => {
      loadSavedStudent();
    }, [])
  );

  async function loadSavedStudent() {
    try {
      const savedStudent = await getStudent();

      if (savedStudent) {
        setFullName(savedStudent.fullName);
        setStudentId(savedStudent.studentId);
        setCourse(savedStudent.course);
        setYearLevel(savedStudent.yearLevel);
        setEmail(savedStudent.email);
        setContactNumber(savedStudent.contactNumber);
        setProfileImage(savedStudent.profileImage || '');
      }
    } catch {
      Alert.alert('Error', 'Could not load the saved information.');
    }
  }

  async function chooseProfilePicture() {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permission Required',
        'Please allow access to your photos.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (result.canceled) {
      return;
    }

    try {
      if (!FileSystem.documentDirectory) {
        Alert.alert('Error', 'Could not access local storage.');
        return;
      }

      const selectedImage = result.assets[0];
      const extension =
        selectedImage.fileName?.split('.').pop() || 'jpg';

      const savedImage =
        `${FileSystem.documentDirectory}student-profile-${Date.now()}.${extension}`;

      await FileSystem.copyAsync({
        from: selectedImage.uri,
        to: savedImage,
      });

      setProfileImage(savedImage);
    } catch {
      Alert.alert('Error', 'Could not save the selected picture.');
    }
  }

  function clearForm() {
    setFullName('');
    setStudentId('');
    setCourse('');
    setYearLevel('');
    setEmail('');
    setContactNumber('');
    setProfileImage('');
  }

  function isValidEmail(value: string) {
    return value.includes('@') && value.includes('.');
  }

  async function handleSave() {
    if (
      !fullName.trim() ||
      !studentId.trim() ||
      !course.trim() ||
      !yearLevel.trim() ||
      !email.trim() ||
      !contactNumber.trim()
    ) {
      Alert.alert('Incomplete Form', 'Please complete all fields.');
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    const student: Student = {
      fullName: fullName.trim(),
      studentId: studentId.trim(),
      course: course.trim(),
      yearLevel: yearLevel.trim(),
      email: email.trim(),
      contactNumber: contactNumber.trim(),
      profileImage,
    };

    try {
      await saveStudent(student);

      Alert.alert('Saved', 'Student information saved successfully.');
      navigation.replace('SavedInfo');
    } catch {
      Alert.alert('Error', 'Could not save the student information.');
    }
  }

  const imageSource = profileImage
    ? { uri: profileImage }
    : require('../assets/profile.jpg');

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.formCard}>
          <Image source={imageSource} style={styles.profileImage} />

          <Pressable
            onPress={chooseProfilePicture}
            style={({ pressed }) => [
              styles.photoButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.photoButtonText}>
              {profileImage
                ? 'Change Profile Picture'
                : 'Choose Profile Picture'}
            </Text>
          </Pressable>

          <Text style={styles.formTitle}>Student Registration Form</Text>

          <Text style={styles.formText}>
            Enter the student information below. Saved information is loaded
            automatically so it can be edited.
          </Text>

          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter full name"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Student ID</Text>
          <TextInput
            style={styles.input}
            value={studentId}
            onChangeText={setStudentId}
            placeholder="Enter student ID"
            placeholderTextColor="#999"
            autoCapitalize="characters"
          />

          <Text style={styles.label}>Course</Text>
          <TextInput
            style={styles.input}
            value={course}
            onChangeText={setCourse}
            placeholder="Example: BSIT"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Year Level</Text>
          <TextInput
            style={styles.input}
            value={yearLevel}
            onChangeText={setYearLevel}
            placeholder="Example: 4th Year"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter email address"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.label}>Contact Number</Text>
          <TextInput
            style={styles.input}
            value={contactNumber}
            onChangeText={setContactNumber}
            placeholder="Enter contact number"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
          />

          <View style={styles.buttonRow}>
            <Pressable
              onPress={clearForm}
              style={({ pressed }) => [
                styles.button,
                styles.grayButton,
                styles.halfButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>Clear</Text>
            </Pressable>

            <Pressable
              onPress={handleSave}
              style={({ pressed }) => [
                styles.button,
                styles.halfButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>Save</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
