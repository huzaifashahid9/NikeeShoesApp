import { View, Text, StyleSheet, Image } from 'react-native';
import React from 'react';

const ProductCard = ({ data }) => {
  return (
    <View style={styles.mainBox}>
      <Image style={styles.image} source={data.thumbnail} />
      <Text style={styles.price}>
        <Text style={styles.priceSymbol}>$</Text>
        {data.price}
      </Text>
      <Text style={styles.title}>{data.title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  mainBox: {
    flex: 1,
    alignItems: 'center',
    margin: 5,
    padding: 20,
  },
  image: {
    width: 130,
    height: 130,
    resizeMode: 'contain',
    transform: [{ rotate: '-30deg' }],
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    color: '#323232',
  },
  priceSymbol: {
    fontSize: 16,
    fontWeight: '600',
    color: '#24afa8',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#323232',
  },
});

export default ProductCard;
