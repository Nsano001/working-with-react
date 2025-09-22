function Booklist() {
    const books = ["React Basics", "Learning TypeScript", "Advanced JavaScript"];
    return (
        <div>
            <h2>Book List</h2>
            <ol>
                {books.map((title, index) => (
                <li key={index}>{title}</li>
             ))}

            </ol>
        </div>
    );
}
export default Booklist;