export interface ServiceItem {
    title: string;
    description: string;
    icon?: React.ReactNode;
}

export interface ContactFormState {
    name: string;
    phone: string;
    comment: string;
}

export interface NavLink {
    label: string;
    href: string;
}