import { siteConfig } from "@/app/config/site";


interface WhatsAppButtonProps {
    message: string;
    className?: string;
    children?: React.ReactNode;
}

export const WhatsAppButton = ({ message, className, children }: WhatsAppButtonProps) => {
    const encodedMessage = encodeURIComponent(message);
    return (
        <a
            href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodedMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`bg-green-600 text-white rounded-lg transition-colors hover:bg-green-700 ${className}`}
        >
            {children || "Consulta por WhatsApp"}
        </a>
    );
};