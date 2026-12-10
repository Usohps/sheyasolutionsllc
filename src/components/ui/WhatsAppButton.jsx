import { FaWhatsapp } from "react-icons/fa6";
import { whatsappLink } from "../../utils/whatsapp";

const WhatsAppButton = ({
  children = "Chat on WhatsApp",
  message,
  className = "",
  ...rest
}) => (
  <a
    href={whatsappLink(message)}
    target="_blank"
    rel="noreferrer"
    className={`btn ${className}`}
    {...rest}
  >
    <span className="btn-icon" aria-hidden="true">
      <FaWhatsapp />
    </span>
    <span className="btn-label">{children}</span>
  </a>
);

export default WhatsAppButton;
