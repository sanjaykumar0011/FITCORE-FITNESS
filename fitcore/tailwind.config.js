module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2D5A27", // green-700
          50: "#F0F9F0", // green-50
          100: "#DCEDDC", // green-100
          200: "#B8DBB8", // green-200
          300: "#94C994", // green-300
          400: "#70B770", // green-400
          500: "#4CA54C", // green-500
          600: "#3D8B3D", // green-600
          700: "#2D5A27", // green-700
          800: "#1E3E1E", // green-800
          900: "#0F1F0F", // green-900
        },
        secondary: {
          DEFAULT: "#FF6B35", // orange-500
          50: "#FFF7F5", // orange-50
          100: "#FFEDE5", // orange-100
          200: "#FFD6C2", // orange-200
          300: "#FFBF9F", // orange-300
          400: "#FFA87C", // orange-400
          500: "#FF6B35", // orange-500
          600: "#E55A2B", // orange-600
          700: "#CC4921", // orange-700
          800: "#B23817", // orange-800
          900: "#99270D", // orange-900
        },
        accent: {
          DEFAULT: "#32CD32", // lime-500
          50: "#F7FFF7", // lime-50
          100: "#EFFFEF", // lime-100
          200: "#DFFFDF", // lime-200
          300: "#CFFFCF", // lime-300
          400: "#BFFFBF", // lime-400
          500: "#32CD32", // lime-500
          600: "#2BB82B", // lime-600
          700: "#24A324", // lime-700
          800: "#1D8E1D", // lime-800
          900: "#167916", // lime-900
        },
        background: "#FAFAFA", // gray-50
        surface: "#FFFFFF", // white
        text: {
          primary: "#2C2C2C", // gray-800
          secondary: "#6B7280", // gray-500
        },
        success: "#10B981", // emerald-500
        warning: "#F59E0B", // amber-500
        error: "#EF4444", // red-500
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        accent: ['Caveat', 'cursive'],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0, 0, 0, 0.1)',
        modal: '0 10px 25px rgba(0, 0, 0, 0.15)',
      },
      transitionDuration: {
        fast: '200ms',
        normal: '300ms',
        slow: '400ms',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'bounce-gentle': 'bounceGentle 0.6s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
          '40%': { transform: 'translateY(-10px)' },
          '60%': { transform: 'translateY(-5px)' },
        },
      },
    },
  },
  plugins: [],
}