import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import React from 'react';
import MenuIcon from '../../Assets/SVG/MenuIcon';
import OptionIcon from '../../Assets/SVG/OptionIcon';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '../../components/ProductCard';
import { productData } from '../../Data/ProductData';
import Animated, {
  FadeInDown,
  FadeInLeft,
  FadeInRight,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';

const Products = () => {
  const navigation = useNavigation();
  const renderItem = ({ item, index }) => {
    return (
      <Animated.View
        entering={FadeInDown.delay(index * 150)
          .duration(800)
          .springify()
          .damping(12)
          .stiffness(80)}
      >
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('ProductDetail', { product: item })
          }
          activeOpacity={0.8}
        >
          <ProductCard data={item} />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.homeIcon}>
        <Animated.View entering={FadeInLeft.delay(200).duration(500)}>
          <TouchableOpacity>
            <MenuIcon />
          </TouchableOpacity>
        </Animated.View>
        <Animated.View entering={FadeInRight.delay(200).duration(500)}>
          <TouchableOpacity>
            <OptionIcon />
          </TouchableOpacity>
        </Animated.View>
      </View>
      <View style={styles.bodyContent}>
        <Text style={styles.title}>Nike Shoes</Text>
        <Text style={styles.description}>Product of your Choice</Text>
      </View>

      <FlatList
        data={productData}
        keyExtractor={item => `${item.id}`}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  homeIcon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
  bodyContent: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  contentContainerStyle: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: 'center',
  },
});

export default Products;
