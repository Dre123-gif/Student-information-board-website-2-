export async function Auth(studentID, password) {
   try {
      const response = await fetch('YOUR_API_URL_HERE', {
         method: "POST",
         headers: {
            'Content-Type': 'application/json'
         },
         body: JSON.stringify({ studentID, password }),
      });
      const data = await response.json();
      if (data.success) {
         return { success: true, data };
      } else {
         console.log('Login failed');
         return { success: false, error: data.error || 'Login failed' };
      }
   } catch (error) {
      console.error('Auth error:', error);
      return { success: false, error: error.message };
   }
}