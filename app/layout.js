export const metadata = {
  title: 'Career Destination Advisor - Find Your Ideal Country',
  description: 'Personalized career destination recommendations for IIT graduates',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
