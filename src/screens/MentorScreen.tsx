import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, gradients } from '../theme/colors';
import { fonts } from '../theme/typography';
import { useApp } from '../context/AppContext';
import { GradientHeader } from '../components/ui';
import { WaveDivider } from '../components/WaveDivider';
import { useStatusBarStyle } from '../hooks/useStatusBarStyle';

export default function MentorScreen() {
  useStatusBarStyle('light-content');
  const { mentorForm, submitMentorForm, resetMentorForm } = useApp();
  const [name, setName] = useState('');
  const [program, setProgram] = useState('');
  const [field, setField] = useState('');
  const [story, setStory] = useState('');

  const handleSubmit = () => {
    if (!name.trim() || !program.trim()) return;
    submitMentorForm(name);
  };

  const handleReset = () => {
    setName('');
    setProgram('');
    setField('');
    setStory('');
    resetMentorForm();
  };

  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <GradientHeader colorsArr={gradients.teal}>
          <View style={styles.sunDot} />
          <Text style={styles.title}>Trở thành Cố vấn 🤝</Text>
          <Text style={styles.subtitle}>
            Cựu thành viên <Text style={{ fontFamily: fonts.body700 }}>SSEAYP</Text> & học sinh đi trước — chia sẻ câu chuyện,
            trở thành người mà một bạn nhỏ vùng cao có thể tin.
          </Text>
          <View style={styles.statsRow}>
            <View>
              <Text style={styles.statNum}>200+</Text>
              <Text style={styles.statLabel}>cố vấn trong cộng đồng</Text>
            </View>
            <View>
              <Text style={styles.statNum}>60+</Text>
              <Text style={styles.statLabel}>bạn được đồng hành</Text>
            </View>
          </View>
          <WaveDivider height={44} />
        </GradientHeader>

        {mentorForm.submitted ? (
          <View style={styles.thankYou}>
            <View style={styles.thankYouIcon}><Text style={{ fontSize: 38 }}>🎉</Text></View>
            <Text style={styles.thankYouTitle}>Cảm ơn {mentorForm.name}!</Text>
            <Text style={styles.thankYouBody}>
              Câu chuyện của bạn đã được gửi đi. Đội ngũ LearnBridge sẽ liên hệ để đưa bạn vào cộng đồng Cố vấn.
            </Text>
            <Pressable style={styles.resetBtn} onPress={handleReset}>
              <Text style={styles.resetBtnText}>Gửi câu chuyện khác</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Họ và tên</Text>
              <TextInput value={name} onChangeText={setName} placeholder="VD: Trịnh Hồng Phúc" placeholderTextColor={colors.textMuted} style={styles.input} />
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Chương trình / Năm tham gia</Text>
              <TextInput value={program} onChangeText={setProgram} placeholder="VD: SSEAYP 2024 · MEXT 2022" placeholderTextColor={colors.textMuted} style={styles.input} />
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Lĩnh vực chuyên môn</Text>
              <TextInput value={field} onChangeText={setField} placeholder="VD: Du học Nhật Bản, khởi nghiệp…" placeholderTextColor={colors.textMuted} style={styles.input} />
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Câu chuyện của bạn</Text>
              <TextInput
                value={story}
                onChangeText={setStory}
                placeholder="Điều gì đã mở ra cánh cửa cho bạn?"
                placeholderTextColor={colors.textMuted}
                style={[styles.input, { height: 84, textAlignVertical: 'top' }]}
                multiline
                numberOfLines={3}
              />
            </View>
            <Pressable style={styles.submitBtn} onPress={handleSubmit}>
              <Text style={styles.submitBtnText}>Tham gia cộng đồng Cố vấn →</Text>
            </Pressable>
            <Text style={styles.footNote}>Miễn phí. Bạn chọn thời gian và cách đồng hành của mình.</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warmBg },
  sunDot: { position: 'absolute', top: 44, right: 16, width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFD35E' },
  title: { fontFamily: fonts.display800, fontSize: 24, color: '#fff' },
  subtitle: { fontFamily: fonts.body400, fontSize: 13, lineHeight: 19, color: '#fff', opacity: 0.95, marginTop: 8 },
  statsRow: { flexDirection: 'row', gap: 20, marginTop: 16 },
  statNum: { fontFamily: fonts.display800, fontSize: 22, color: '#fff' },
  statLabel: { fontFamily: fonts.body400, fontSize: 10.5, color: '#fff', opacity: 0.9 },
  form: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 26, gap: 13 },
  field: { gap: 6 },
  fieldLabel: { fontFamily: fonts.body600, fontSize: 12, color: colors.textSecondary },
  input: {
    borderWidth: 1, borderColor: colors.borderNeutral, borderRadius: 12, padding: 12,
    fontFamily: fonts.body400, fontSize: 14, color: colors.textPrimary, backgroundColor: '#fff',
  },
  submitBtn: {
    marginTop: 4, backgroundColor: colors.teal, borderRadius: 999, paddingVertical: 14, alignItems: 'center',
    shadowColor: colors.teal, shadowOpacity: 0.32, shadowRadius: 22, shadowOffset: { width: 0, height: 10 }, elevation: 4,
  },
  submitBtnText: { fontFamily: fonts.display700, fontSize: 15, color: '#fff' },
  footNote: { fontFamily: fonts.body400, fontSize: 11, color: colors.textMuted, textAlign: 'center', lineHeight: 16 },
  thankYou: { padding: 40, alignItems: 'center' },
  thankYouIcon: { width: 76, height: 76, borderRadius: 38, backgroundColor: colors.successGreenBg, alignItems: 'center', justifyContent: 'center' },
  thankYouTitle: { fontFamily: fonts.display800, fontSize: 22, color: colors.textPrimary, marginTop: 18 },
  thankYouBody: { fontFamily: fonts.body400, fontSize: 13.5, lineHeight: 20, color: colors.textSecondary, marginTop: 8, textAlign: 'center' },
  resetBtn: { marginTop: 22, backgroundColor: colors.teal, borderRadius: 999, paddingVertical: 12, paddingHorizontal: 22 },
  resetBtnText: { fontFamily: fonts.body600, fontSize: 14, color: '#fff' },
});
