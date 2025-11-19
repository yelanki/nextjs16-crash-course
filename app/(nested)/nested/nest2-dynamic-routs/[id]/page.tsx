 const DynamicId=async ({ params }: { params:Promise<{ id: string }> }) => {
    const {id}= await params;
    return(
        <div>
            <h1>Nested Page</h1>
            <p>This is the dynamic nested page with ID {id}.</p>
        </div> 
    )
};
export default DynamicId;