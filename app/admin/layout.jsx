import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "Festovee. - Admin",
    description: "Festovee. - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
