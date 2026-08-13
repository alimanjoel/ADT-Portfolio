import { StyleSheet } from 'react-native';

export const colors = {
  navy: '#102A43',
  blue: '#2474C6',
  lightBlue: '#EAF4FD',
  yellow: '#F4B942',
  background: '#F4F7FB',
  white: '#FFFFFF',
  text: '#1F2937',
  gray: '#667085',
  border: '#D9E2EC',
  red: '#C83E3E',
  green: '#18794E',
};

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: 18,
    paddingBottom: 32,
  },

  hero: {
    padding: 22,
    borderRadius: 22,
    backgroundColor: colors.navy,
  },

  heroSmall: {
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

  card: {
    marginTop: 16,
    padding: 18,
    borderRadius: 18,
    backgroundColor: colors.white,
    elevation: 2,
  },

  profileImage: {
    width: 96,
    height: 96,
    alignSelf: 'center',
    marginBottom: 14,
    borderWidth: 4,
    borderColor: colors.yellow,
    borderRadius: 48,
  },


  photoButton: {
    alignSelf: 'center',
    marginBottom: 8,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: colors.lightBlue,
  },

  photoButtonText: {
    color: colors.blue,
    fontSize: 13,
    fontWeight: 'bold',
  },

  cardTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  cardText: {
    marginTop: 7,
    color: colors.gray,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },

  savedPreview: {
    marginTop: 16,
    padding: 17,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#BFD8EC',
    backgroundColor: colors.lightBlue,
  },

  savedPreviewLabel: {
    color: colors.blue,
    fontSize: 12,
    fontWeight: 'bold',
  },

  savedPreviewName: {
    marginTop: 5,
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },

  savedPreviewText: {
    marginTop: 4,
    color: colors.gray,
    fontSize: 13,
  },

  button: {
    marginTop: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.blue,
  },

  buttonPressed: {
    opacity: 0.75,
  },

  darkButton: {
    backgroundColor: colors.navy,
  },

  grayButton: {
    backgroundColor: colors.gray,
  },

  redButton: {
    backgroundColor: colors.red,
  },

  buttonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: 'bold',
  },

  formCard: {
    padding: 18,
    borderRadius: 18,
    backgroundColor: colors.white,
    elevation: 2,
  },

  formTitle: {
    color: colors.text,
    fontSize: 21,
    fontWeight: 'bold',
  },

  formText: {
    marginTop: 5,
    marginBottom: 8,
    color: colors.gray,
    fontSize: 13,
    lineHeight: 19,
  },

  label: {
    marginTop: 13,
    marginBottom: 6,
    color: colors.text,
    fontSize: 13,
    fontWeight: 'bold',
  },

  input: {
    minHeight: 50,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    color: colors.text,
    backgroundColor: '#FAFCFE',
    fontSize: 15,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },

  halfButton: {
    width: '48%',
  },

  infoHeader: {
    alignItems: 'center',
    padding: 22,
    borderRadius: 22,
    backgroundColor: colors.navy,
  },

  infoName: {
    color: colors.white,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  infoCourse: {
    marginTop: 6,
    color: '#DCEAF6',
    fontSize: 14,
    textAlign: 'center',
  },

  savedBadge: {
    marginTop: 10,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#E6F5ED',
  },

  savedBadgeText: {
    color: colors.green,
    fontSize: 11,
    fontWeight: 'bold',
  },

  infoCard: {
    marginTop: 16,
    padding: 18,
    borderRadius: 18,
    backgroundColor: colors.white,
    elevation: 2,
  },

  detailRow: {
    paddingVertical: 12,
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

  emptyCard: {
    marginTop: 20,
    padding: 24,
    borderRadius: 18,
    alignItems: 'center',
    backgroundColor: colors.white,
    elevation: 2,
  },

  emptyIcon: {
    fontSize: 34,
  },

  emptyTitle: {
    marginTop: 10,
    color: colors.text,
    fontSize: 19,
    fontWeight: 'bold',
  },

  emptyText: {
    marginTop: 7,
    color: colors.gray,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
