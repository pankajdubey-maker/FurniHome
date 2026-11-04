export default function Whatsapp() {
  const number = import.meta.env.VITE_WHATSAPP_NUMBER || '91XXXXXXXXXX';
  return (
    <a href={`https://wa.me/${number}`} className="whatsapp-float" target="_blank"
      rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
      <i className="bi bi-whatsapp"></i>
    </a>
  );
}
