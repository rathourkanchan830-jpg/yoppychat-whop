import jwt from 'jsonwebtoken';

export default function handler(req, res) {
  if (req.method === 'POST') {
    const { user, company } = req.body;

    // Create a payload with all the information your Flask app will need
    const payload = {
      whop_user_id: user.id,
      email: user.email,
      name: user.name,
      profile_pic_url: user.profile_pic_url,
      whop_company_id: company.id, // This is the ID of the community the user is in
    };

    // Sign the token with your shared secret.
    // Set a short expiration time (e.g., 5 minutes) as this token is only used once for the redirect.
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5m' });

    // Send the token back to the embed page
    res.status(200).json({ token });
  } else {
    // Handle any non-POST requests
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}