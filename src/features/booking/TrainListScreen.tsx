import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { ArrowLeft, Filter, Train, Clock, MapPin, ChevronRight, CheckCircle2 } from 'lucide-react-native';
import { REALISTIC_TRAINS, TrainSchedule, TrainClass } from './trainData';

const TrainClassCard = ({ trainClass, onPress }: { trainClass: TrainClass, onPress: () => void }) => {
  const isWaitlisted = trainClass.available === 0 && trainClass.waitlist && trainClass.waitlist > 0;
  
  return (
    <TouchableOpacity style={styles.classCard} onPress={onPress}>
      <View style={styles.classTop}>
        <Text style={styles.classCode}>{trainClass.code}</Text>
        <Text style={styles.classPrice}>₹{trainClass.price}</Text>
      </View>
      <View style={styles.classBottom}>
        {isWaitlisted ? (
          <>
            <Text style={styles.waitlistText}>WL {trainClass.waitlist}</Text>
            <Text style={styles.chanceText}>{trainClass.chance}% chance</Text>
          </>
        ) : (
          <Text style={styles.availableText}>AVAILABLE {trainClass.available}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const TrainCard = ({ train, from, to, date }: { train: TrainSchedule, from: string, to: string, date: string }) => {
  const navigation = useNavigation<any>();

  const handleBook = (cls: TrainClass) => {
    navigation.navigate('TrainPassenger', {
      trainNumber: train.number,
      trainName: train.name,
      trainClassCode: cls.code,
      date: date,
      fromStation: `${train.fromCode}-${train.fromName}`,
      toStation: `${train.toCode}-${train.toName}`,
      availability: cls.available > 0 ? `AVAILABLE ${cls.available}` : `WL ${cls.waitlist}`
    });
  };

  return (
    <View style={styles.trainCard}>
      <View style={styles.trainHeader}>
        <Text style={styles.trainName}>{train.name}</Text>
        <Text style={styles.trainNumber}>#{train.number}</Text>
      </View>
      
      <View style={styles.timeRow}>
        <View style={styles.timeBlock}>
          <Text style={styles.timeText}>{train.departureTime}</Text>
          <Text style={styles.stationText}>{train.fromCode}</Text>
        </View>
        <View style={styles.durationBlock}>
          <Text style={styles.durationText}>{train.duration}</Text>
          <View style={styles.durationLine}>
            <View style={styles.dot} />
            <View style={styles.line} />
            <View style={styles.dot} />
          </View>
        </View>
        <View style={styles.timeBlock}>
          <Text style={styles.timeText}>{train.arrivalTime}</Text>
          <Text style={styles.stationText}>{train.toCode}</Text>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.classesScroll}>
        {train.classes.map((cls, idx) => (
          <TrainClassCard key={idx} trainClass={cls} onPress={() => handleBook(cls)} />
        ))}
      </ScrollView>

      <View style={styles.trainFooter}>
        <View style={styles.daysRow}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => {
            const isRunning = train.runningDays[idx] === day;
            return (
              <Text key={idx} style={[styles.dayText, isRunning && styles.dayTextActive]}>
                {day}
              </Text>
            );
          })}
        </View>
        <TouchableOpacity style={styles.bookSmallBtn} onPress={() => handleBook(train.classes[0])}>
          <Text style={styles.bookSmallText}>Book</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const TrainListScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const { from, to, date } = route.params || { from: 'NDLS', to: 'MMCT', date: '22 May' };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>{from.split(' ')[0]} → {to.split(' ')[0]}</Text>
          <Text style={styles.headerSubtitle}>{date} • {REALISTIC_TRAINS.length} Trains found</Text>
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Filter size={20} color="white" />
        </TouchableOpacity>
      </View>

      {/* List */}
      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {/* Free Cancellation Banner */}
        <View style={styles.banner}>
          <CheckCircle2 size={16} color="#10B981" />
          <Text style={styles.bannerText}>Free cancellation available on selected trains</Text>
        </View>

        {REALISTIC_TRAINS.map((train) => (
          <TrainCard key={train.id} train={train} from={from} to={to} date={date} />
        ))}
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2970FF',
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingTop: 48,
  },
  backBtn: {
    marginRight: 16,
  },
  headerTitleContainer: {
    flex: 1,
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    marginTop: 2,
  },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    padding: 16,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#D1FAE5',
  },
  bannerText: {
    color: '#065F46',
    fontSize: 13,
    fontWeight: '500',
    marginLeft: 8,
  },
  trainCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  trainHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  trainName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  trainNumber: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  timeBlock: {
    alignItems: 'center',
  },
  timeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  stationText: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  durationBlock: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 16,
  },
  durationText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  durationLine: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D1D5DB',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#D1D5DB',
  },
  classesScroll: {
    paddingBottom: 16,
  },
  classCard: {
    width: 100,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    marginRight: 12,
    overflow: 'hidden',
  },
  classTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 8,
    backgroundColor: '#F9FAFB',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  classCode: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#374151',
  },
  classPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
  },
  classBottom: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
  },
  availableText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#10B981',
  },
  waitlistText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#F59E0B',
  },
  chanceText: {
    fontSize: 9,
    color: '#6B7280',
    marginTop: 2,
  },
  trainFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
  },
  daysRow: {
    flexDirection: 'row',
    gap: 4,
  },
  dayText: {
    fontSize: 11,
    color: '#D1D5DB',
    fontWeight: 'bold',
  },
  dayTextActive: {
    color: '#374151',
  },
  bookSmallBtn: {
    backgroundColor: '#2970FF',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
  },
  bookSmallText: {
    color: 'white',
    fontSize: 13,
    fontWeight: 'bold',
  },
});
