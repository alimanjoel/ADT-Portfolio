import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import * as ImagePicker from "expo-image-picker";
import type { Dispatch, SetStateAction } from "react";
import type { ImageSourcePropType } from "react-native";
import { Alert, Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import type { RootStackParamList } from "../navigation/types";
import { student } from "../studentData";
import { styles } from "../styles";

type Props = NativeStackScreenProps<RootStackParamList, "Profile"> & {
  profileImage: ImageSourcePropType;
  setProfileImage: Dispatch<SetStateAction<ImageSourcePropType>>;
};

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

export default function ProfileScreen({
  profileImage,
  setProfileImage,
}: Props) {
  async function choosePhoto() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission Required", "Please allow access to your photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setProfileImage({ uri: result.assets[0].uri });
    }
  }

  return (
    <SafeAreaView style={styles.screen} edges={["bottom"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileHeader}>
          <Image source={profileImage} style={styles.bigAvatar} />

          <Pressable onPress={choosePhoto} style={styles.changePhotoButton}>
            <Text style={styles.changePhotoText}>Change Photo</Text>
          </Pressable>

          <Text style={styles.profileName}>{student.name}</Text>
          <Text style={styles.profileCourse}>{student.course}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Student Information</Text>

          <Detail label="Student ID" value={student.studentId} />
          <Detail label="Course" value={student.course} />
          <Detail label="Year Level" value={student.yearLevel} />
          <Detail label="Department" value={student.department} />
          <Detail label="School" value={student.school} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
