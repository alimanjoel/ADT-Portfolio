import { StyleSheet } from 'react-native';

export const colors = {
  navy: '#102A43',
  blue: '#2474C6',
  yellow: '#F4B942',
  background: '#F4F7FB',
  white: '#FFFFFF',
  text: '#1F2937',
  gray: '#667085',
  border: '#D9E2EC',
};

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: 18,
    paddingBottom: 30,
  },

  hero: {
    padding: 22,
    borderRadius: 22,
    backgroundColor: colors.navy,
  },

  smallText: {
    color: colors.yellow,
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  heroTitle: {
    marginTop: 6,
    color: colors.white,
    fontSize: 27,
    fontWeight: 'bold',
  },

  heroText: {
    marginTop: 8,
    color: '#DCEAF6',
    fontSize: 14,
    lineHeight: 21,
  },

  profileCard: {
    marginTop: 16,
    padding: 18,
    borderRadius: 18,
    backgroundColor: colors.white,
    elevation: 3,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 60,
    height: 60,
    marginRight: 14,
    borderWidth: 3,
    borderColor: colors.yellow,
    borderRadius: 30,
  },

  name: {
    color: colors.text,
    fontSize: 17,
    fontWeight: 'bold',
  },

  course: {
    marginTop: 4,
    color: colors.gray,
    fontSize: 13,
    lineHeight: 18,
  },

  sectionTitle: {
    marginTop: 24,
    marginBottom: 12,
    color: colors.text,
    fontSize: 20,
    fontWeight: 'bold',
  },

  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  menuCard: {
    width: '48%',
    minHeight: 145,
    marginBottom: 13,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    elevation: 2,
  },

  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },

  menuIcon: {
    fontSize: 25,
  },

  menuTitle: {
    marginTop: 12,
    color: colors.text,
    fontSize: 17,
    fontWeight: 'bold',
  },

  menuText: {
    marginTop: 6,
    color: colors.gray,
    fontSize: 12,
    lineHeight: 18,
  },

  pageHeader: {
    padding: 22,
    borderRadius: 22,
    backgroundColor: colors.blue,
  },

  pageTitle: {
    color: colors.white,
    fontSize: 26,
    fontWeight: 'bold',
  },

  pageText: {
    marginTop: 7,
    color: '#E8F3FC',
    fontSize: 14,
    lineHeight: 21,
  },

  card: {
    marginTop: 16,
    padding: 18,
    borderRadius: 18,
    backgroundColor: colors.white,
    elevation: 2,
  },

  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },

  paragraph: {
    marginTop: 8,
    color: colors.gray,
    fontSize: 14,
    lineHeight: 22,
  },

  detailRow: {
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  detailLabel: {
    color: colors.gray,
    fontSize: 12,
    fontWeight: 'bold',
  },

  detailValue: {
    marginTop: 4,
    color: colors.text,
    fontSize: 15,
  },

  contactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  contactCard: {
    width: '48%',
    minHeight: 135,
    marginTop: 14,
    padding: 15,
    borderRadius: 17,
    backgroundColor: colors.white,
    elevation: 2,
  },

  contactIcon: {
    fontSize: 24,
  },

  contactLabel: {
    marginTop: 10,
    color: colors.text,
    fontSize: 14,
    fontWeight: 'bold',
  },

  contactValue: {
    marginTop: 5,
    color: colors.gray,
    fontSize: 12,
    lineHeight: 18,
  },

  profileHeader: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 22,
    backgroundColor: colors.navy,
  },

  bigAvatar: {
    width: 100,
    height: 100,
    borderWidth: 4,
    borderColor: colors.yellow,
    borderRadius: 50,
  },

  changePhotoButton: {
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: colors.blue,
  },

  changePhotoText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: 'bold',
  },

  profileName: {
    marginTop: 14,
    color: colors.white,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  profileCourse: {
    marginTop: 7,
    color: '#DCEAF6',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
});
