export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/product', label: 'Product' },
  { href: '/transactionFlow', label: 'Transaction Flow' },
] as const;

export const products = [
  {
    id: 1,
    name: 'Kaleng biskuit bulat',
    description: 'Kaleng biskuit bentuk bulat',
    price: 'Customizable',
    image: '/image/kaleng bulat.png',
  },
  {
    id: 2,
    name: 'Kaleng biskuit kotak',
    description: 'Kaleng Biskuit bentuk kotak',
    price: 'Customizable',
    image: '/image/kaleng pesergi panjang.png',
  },
  {
    id: 3,
    name: 'Kotak Kaleng kue',
    description: 'Kaleng kue dengan ukuran silinder',
    price: 'Customizable',
    image: '/image/kaleng silinder.png',
  },
  {
    id: 7,
    name: 'Kotak kaleng Berongga',
    description: 'Kotak kaleng dengan cekungan',
    price: 'Customizable',
    image: '/image/kaleng berongga.png',
  },
] as const;
