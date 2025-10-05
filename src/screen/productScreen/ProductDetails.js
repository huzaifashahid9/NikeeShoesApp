import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Animated,
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackIcon from '../../Assets/SVG/BackIcon';
import HeartIcon from '../../Assets/SVG/HeartIcon';
import { useNavigation } from '@react-navigation/native';
import { scrollTo } from 'react-native-reanimated';

const ProductDetails = ({ route }) => {
  const { product } = route.params;
  const navigation = useNavigation();
  const [isFav, setIsFav] = useState(false);
  const [selectedSize, setSelectedSize] = useState(null);

  const sizes = ['7', '8', '9', '10', '11', '12'];

  const fadeInUp = useRef(new Animated.Value(100)).current;
  const fadeInDown = useRef(new Animated.Value(-100)).current;
  const opacityTop = useRef(new Animated.Value(0)).current;
  const opacityBottom = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      // First: Grey background fades in from top
      Animated.parallel([
        Animated.timing(fadeInUp, {
          toValue: 0,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacityTop, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
      // Then: Product image scales in
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 40,
        useNativeDriver: true,
      }),
      // Finally: Bottom content fades in from bottom
      Animated.parallel([
        Animated.timing(fadeInDown, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacityBottom, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Button bounce animation loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(buttonScale, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(buttonScale, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  const handleAddToCart = () => {
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(buttonScale, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const renderStars = rating => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Text key={`star-${i}`} style={styles.star}>
          ★
        </Text>,
      );
    }
    if (hasHalfStar) {
      stars.push(
        <Text key="half-star" style={styles.star}>
          ☆
        </Text>,
      );
    }
    return stars;
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Animated.View
          style={[
            styles.greyBackground,
            {
              opacity: opacityTop,
              transform: [{ translateY: fadeInUp }],
            },
          ]}
        >
          <SafeAreaView />
          <View style={styles.headerIcon}>
            <TouchableOpacity
              style={styles.iconStyles}
              onPress={() => navigation.goBack()}
            >
              <BackIcon />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setIsFav(!isFav)}
              style={styles.iconStyles}
            >
              <HeartIcon isFav={isFav} />
            </TouchableOpacity>
          </View>

          <Animated.Image
            source={product.thumbnail}
            style={[
              styles.productImage,
              {
                transform: [{ scale: scaleAnim }],
              },
            ]}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.bodyContent,
            {
              opacity: opacityBottom,
              transform: [{ translateY: fadeInDown }],
            },
          ]}
        >
          <View style={styles.titleSection}>
            <Text style={styles.title}>{product.title}</Text>
          </View>

          <View style={styles.ratingPriceContainer}>
            <View style={styles.ratingContainer}>
              {renderStars(product.rating)}
              <Text style={styles.ratingText}>({product.rating})</Text>
            </View>
            <Text style={styles.price}>${product.price}</Text>
          </View>

          <View style={styles.descriptionSection}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>

          <View style={styles.sizeSection}>
            <Text style={styles.sectionTitle}>Select Size</Text>
            <View style={styles.sizesContainer}>
              {sizes.map(size => (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.sizeButton,
                    selectedSize === size && styles.sizeButtonSelected,
                  ]}
                  onPress={() => setSelectedSize(size)}
                >
                  <Text
                    style={[
                      styles.sizeText,
                      selectedSize === size && styles.sizeTextSelected,
                    ]}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
            <TouchableOpacity
              style={styles.addToCartButton}
              onPress={handleAddToCart}
            >
              <Text style={styles.addToCartText}>Add to Cart</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  greyBackground: {
    height: 350,
    backgroundColor: '#f5f5f5',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  headerIcon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  iconStyles: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 3,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.51,
    shadowRadius: 13.16,
    elevation: 20,
  },
  productImage: {
    height: 200,
    width: 300,
    resizeMode: 'contain',
    alignSelf: 'center',
    top: 60,
  },
  bodyContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  titleSection: {
    marginBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
  ratingPriceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    fontSize: 20,
    color: '#FFD700',
    marginRight: 2,
  },
  ratingText: {
    fontSize: 16,
    color: '#666',
    marginLeft: 5,
    fontWeight: '600',
  },
  price: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#000',
  },
  descriptionSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    textAlign: 'justify',
  },
  sizeSection: {
    marginBottom: 30,
  },
  sizesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  sizeButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  sizeButtonSelected: {
    borderColor: '#000',
    backgroundColor: '#000',
  },
  sizeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  sizeTextSelected: {
    color: '#fff',
  },
  addToCartButton: {
    backgroundColor: '#000',
    borderRadius: 30,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    marginBottom: 20,
  },
  addToCartText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ProductDetails;
