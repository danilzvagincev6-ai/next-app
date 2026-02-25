export default async function ProductPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  return (
    <main>
      <h1>Продукт</h1>
      <p>ID продукта: {id}</p>
    </main>
  );
}