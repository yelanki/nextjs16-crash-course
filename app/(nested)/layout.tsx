const Layout=({ children }: { children: React.ReactNode }) => {
    return(
        <div>
            <h1>Root Layout for nested</h1>
            {children}
        </div> 
    )
};

export default Layout;