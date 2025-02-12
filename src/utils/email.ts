interface EmailData {
  name?: string;
  company?: string;
  email: string;
}

export async function submitEmail(data: EmailData) {
  try {
    const response = await fetch('https://api.archon.inc/submit-inquiry', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...data,
        to: 'inquiries@archon.inc',
      }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to submit inquiry');
    }
    
    return true;
  } catch (error) {
    console.error('Error submitting inquiry:', error);
    return false;
  }
} 