export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#050814',
        'dark-card': '#13182f',
        'muted': '#8b93a2',
      },
      boxShadow: {
        glow: '0 20px 50px rgba(15, 23, 42, 0.4)',
      },
    },
  },
  plugins: [],
};
