import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootStackParamList } from '../navigation/types';
import { colors, gradients } from '../theme/colors';
import { fonts } from '../theme/typography';
import { useApp } from '../context/AppContext';
import { BackButton, Chip, RowOption } from '../components/ui';
import { PROVINCES } from '../data/provinces';
import { AGE_OPTIONS, GRADE_OPTIONS, INTEREST_OPTIONS, ENGLISH_OPTIONS, FINANCE_OPTIONS } from '../data/onboarding';
import { useStatusBarStyle } from '../hooks/useStatusBarStyle';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const TOTAL_STEPS = 6;

export default function OnboardingScreen({ navigation }: Props) {
  useStatusBarStyle('dark-content');
  const insets = useSafeAreaInsets();
  const app = useApp();
  const { profile, obStep, setObStep, setProfileField, toggleInterest, setOnboarded } = app;
  const [provincePickerOpen, setProvincePickerOpen] = useState(false);

  const canNext = [
    !!profile.name.trim(),
    !!profile.province,
    !!profile.age && !!profile.grade,
    profile.interests.length > 0,
    !!profile.english,
    !!profile.finance,
  ][obStep];

  const handleBack = () => {
    if (obStep <= 0) navigation.replace('Welcome');
    else setObStep(obStep - 1);
  };

  const handleNext = () => {
    if (!canNext) return;
    if (obStep >= TOTAL_STEPS - 1) {
      setOnboarded(true);
      navigation.replace('Main');
    } else {
      setObStep(obStep + 1);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
        <BackButton onPress={handleBack} />
        <View style={styles.progressRow}>
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <View key={i} style={[styles.progressSeg, { backgroundColor: i <= obStep ? colors.orange : 'rgba(42,32,22,.1)' }]} />
          ))}
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <Text style={styles.stepLabel}>Câu {obStep + 1}/6</Text>

        {obStep === 0 && (
          <View>
            <Text style={styles.h1}>Em tên là gì?</Text>
            <Text style={styles.p}>Để LearnBridge và các cố vấn xưng hô thân thiện với em nhé.</Text>
            <TextInput
              value={profile.name}
              onChangeText={(v) => setProfileField('name', v)}
              placeholder="VD: Nguyễn Thị Mai"
              placeholderTextColor={colors.textMuted}
              style={styles.input}
            />
          </View>
        )}

        {obStep === 1 && (
          <View>
            <Text style={styles.h1}>Em đến từ tỉnh nào?</Text>
            <Text style={styles.p}>Radar AI ưu tiên cơ hội gần em và những người đi trước cùng quê.</Text>
            <Pressable style={styles.select} onPress={() => setProvincePickerOpen(true)}>
              <Text style={profile.province ? styles.selectValue : styles.selectPlaceholder}>
                {profile.province || 'Chọn tỉnh / thành phố…'}
              </Text>
              <Text style={styles.chevron}>▼</Text>
            </Pressable>
            {!!profile.province && (
              <View style={styles.provinceConfirmChip}>
                <Text style={{ fontSize: 14 }}>📍</Text>
                <Text style={styles.provinceConfirmText}>Em ở {profile.province}</Text>
              </View>
            )}
            <Modal visible={provincePickerOpen} animationType="slide" transparent onRequestClose={() => setProvincePickerOpen(false)}>
              <Pressable style={styles.modalBackdrop} onPress={() => setProvincePickerOpen(false)}>
                <View style={styles.modalSheet}>
                  <ScrollView>
                    {PROVINCES.map((p) => (
                      <Pressable
                        key={p}
                        style={styles.modalRow}
                        onPress={() => {
                          setProfileField('province', p);
                          setProvincePickerOpen(false);
                        }}
                      >
                        <Text style={[styles.modalRowText, p === profile.province && { color: colors.orange, fontFamily: fonts.body700 }]}>
                          {p}
                        </Text>
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>
              </Pressable>
            </Modal>
          </View>
        )}

        {obStep === 2 && (
          <View>
            <Text style={styles.h1}>Thông tin cá nhân</Text>
            <Text style={styles.p}>Để lọc đúng bậc học và độ tuổi phù hợp với em.</Text>
            <Text style={styles.fieldLabel}>Em bao nhiêu tuổi?</Text>
            <View style={styles.wrapRow}>
              {AGE_OPTIONS.map((a) => (
                <Chip key={a} label={a} active={profile.age === a} onPress={() => setProfileField('age', a)} />
              ))}
            </View>
            <Text style={[styles.fieldLabel, { marginTop: 22 }]}>Em đang học lớp mấy?</Text>
            <View style={styles.wrapRow}>
              {GRADE_OPTIONS.map((g) => (
                <Chip key={g} label={g} active={profile.grade === g} onPress={() => setProfileField('grade', g)} />
              ))}
            </View>
            {profile.grade === 'Khác' && (
              <TextInput
                value={profile.gradeOther}
                onChangeText={(v) => setProfileField('gradeOther', v)}
                placeholder="Em đang học ở bậc nào?"
                placeholderTextColor={colors.textMuted}
                style={styles.inputSmall}
              />
            )}
            <Text style={[styles.fieldLabel, { marginTop: 22 }]}>Em đang học trường nào?</Text>
            <TextInput
              value={profile.school}
              onChangeText={(v) => setProfileField('school', v)}
              placeholder="VD: THPT Mộc Châu, ĐH Bách Khoa Hà Nội…"
              placeholderTextColor={colors.textMuted}
              style={styles.inputSmall}
            />
          </View>
        )}

        {obStep === 3 && (
          <View>
            <Text style={styles.h1}>Em quan tâm tới điều gì?</Text>
            <Text style={styles.p}>Chọn tất cả những gì em thấy hứng thú — có thể chọn nhiều.</Text>
            <View style={{ gap: 10 }}>
              {INTEREST_OPTIONS.map((it) => (
                <RowOption
                  key={it.key}
                  label={it.label}
                  selected={profile.interests.includes(it.key)}
                  onPress={() => toggleInterest(it.key)}
                />
              ))}
            </View>
            {profile.interests.includes('other') && (
              <TextInput
                value={profile.otherInterest}
                onChangeText={(v) => setProfileField('otherInterest', v)}
                placeholder="Em quan tâm tới điều gì khác?"
                placeholderTextColor={colors.textMuted}
                style={styles.inputSmall}
              />
            )}
          </View>
        )}

        {obStep === 4 && (
          <View>
            <Text style={styles.h1}>Em đánh giá trình độ tiếng Anh của mình như nào?</Text>
            <Text style={styles.p}>Giúp lọc chương trình đúng với trình độ của em — không sao nếu chưa giỏi.</Text>
            <View style={{ gap: 10 }}>
              {ENGLISH_OPTIONS.map((e) => (
                <RowOption key={e} label={e} selected={profile.english === e} onPress={() => setProfileField('english', e)} />
              ))}
            </View>
            {profile.english === 'Khác' && (
              <TextInput
                value={profile.englishOther}
                onChangeText={(v) => setProfileField('englishOther', v)}
                placeholder="Mô tả trình độ tiếng Anh của em…"
                placeholderTextColor={colors.textMuted}
                style={styles.inputSmall}
              />
            )}
          </View>
        )}

        {obStep === 5 && (
          <View>
            <Text style={styles.h1}>Em có cần hỗ trợ tài chính?</Text>
            <Text style={styles.p}>Nếu cần, Radar sẽ ưu tiên học bổng miễn phí và toàn phần cho em.</Text>
            <View style={{ gap: 10 }}>
              {FINANCE_OPTIONS.map((f) => (
                <RowOption key={f} label={f} selected={profile.finance === f} onPress={() => setProfileField('finance', f)} />
              ))}
            </View>
            <Text style={styles.fieldLabel}>
              Vì sao em chọn như vậy? <Text style={{ fontFamily: fonts.body500, color: colors.textMuted2 }}>(không bắt buộc)</Text>
            </Text>
            <TextInput
              value={profile.financeReason}
              onChangeText={(v) => setProfileField('financeReason', v)}
              placeholder="VD: Gia đình em làm nông, rất mong được hỗ trợ toàn phần…"
              placeholderTextColor={colors.textMuted}
              style={[styles.inputSmall, { height: 76, textAlignVertical: 'top' }]}
              multiline
              numberOfLines={3}
            />
          </View>
        )}
      </ScrollView>

      <View style={[styles.ctaWrap, { paddingBottom: Math.max(insets.bottom, 20) }]}>
        <Pressable onPress={handleNext} disabled={!canNext} style={{ opacity: canNext ? 1 : 0.45 }}>
          <LinearGradient colors={gradients.orangeButton} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.cta}>
            <Text style={styles.ctaLabel}>{obStep >= TOTAL_STEPS - 1 ? 'Xem cơ hội của em →' : 'Tiếp tục →'}</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warmBg },
  topBar: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 8, flexDirection: 'row', alignItems: 'center', gap: 13 },
  progressRow: { flex: 1, flexDirection: 'row', gap: 5 },
  progressSeg: { flex: 1, height: 5, borderRadius: 999 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 12 },
  stepLabel: { fontFamily: fonts.body700, fontSize: 12.5, color: colors.orange, letterSpacing: 0.3 },
  h1: { fontFamily: fonts.display800, fontSize: 26, marginTop: 9, lineHeight: 30, color: colors.textPrimary },
  p: { fontFamily: fonts.body400, fontSize: 13.5, color: colors.textSecondary, lineHeight: 20, marginTop: 9, marginBottom: 18 },
  fieldLabel: { fontFamily: fonts.body700, fontSize: 13, color: colors.textSecondary2, marginBottom: 10 },
  input: {
    width: '100%', borderWidth: 1.5, borderColor: colors.borderNeutral, borderRadius: 14, padding: 15,
    fontFamily: fonts.body400, fontSize: 15, color: colors.textPrimary, backgroundColor: colors.white,
  },
  inputSmall: {
    width: '100%', borderWidth: 1.5, borderColor: colors.borderNeutral, borderRadius: 14, padding: 14, marginTop: 10,
    fontFamily: fonts.body400, fontSize: 14, color: colors.textPrimary, backgroundColor: colors.white,
  },
  select: {
    width: '100%', borderWidth: 1.5, borderColor: colors.borderNeutral, borderRadius: 14, padding: 15,
    backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  selectValue: { fontFamily: fonts.body600, fontSize: 15, color: colors.textPrimary },
  selectPlaceholder: { fontFamily: fonts.body400, fontSize: 15, color: colors.textMuted },
  chevron: { color: colors.textSecondary2, fontSize: 12 },
  provinceConfirmChip: {
    marginTop: 14, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#FFF1E9', borderWidth: 1.5, borderColor: colors.orange, borderRadius: 999, paddingVertical: 9, paddingHorizontal: 15,
  },
  provinceConfirmText: { fontFamily: fonts.body700, fontSize: 14, color: colors.orangeDark },
  wrapRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,.35)', justifyContent: 'flex-end' },
  modalSheet: { backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '70%', paddingVertical: 8 },
  modalRow: { paddingVertical: 14, paddingHorizontal: 22, borderBottomWidth: 1, borderBottomColor: '#F1ECE4' },
  modalRowText: { fontFamily: fonts.body500, fontSize: 15, color: colors.textPrimary },
  ctaWrap: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 30, backgroundColor: colors.warmBg },
  cta: { borderRadius: 16, paddingVertical: 16, alignItems: 'center' },
  ctaLabel: { fontFamily: fonts.display700, fontSize: 16, color: '#fff' },
});
