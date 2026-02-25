export default function CommentsPage({ params }: { params: { id: string } }) {
  return (
    <main>
      <h1>Комментарии к продукту</h1>
      <p>ID продукта: {params.id}</p>
      <p>Раздел комментариев</p>
    </main>
  );
}