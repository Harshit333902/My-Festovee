import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "Festovee. - Store Dashboard",
    description: "Festovee. - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
