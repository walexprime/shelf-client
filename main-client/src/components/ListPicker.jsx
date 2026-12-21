import { Link } from 'react-router'
import { useLists, useSetMembership } from '../queries/lists'

function ListPicker({ book }) {
  const { data: lists, isPending, isError } = useLists()
  const membership = useSetMembership()
  const memberOf = book.listIds ?? []

  if (isPending) return <p className="text-sm text-gray-500">Loading lists...</p>
  if (isError) return <p className="text-sm text-red-600">Couldn't load your lists.</p>

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold">Lists</h2>

      {lists.length === 0 ? (
        <p className="text-sm text-gray-500">
          You have no lists yet.{' '}
          <Link to="/lists" className="text-indigo-600 hover:underline">
            Create one
          </Link>
          .
        </p>
      ) : (
        <ul className="space-y-1">
          {lists.map(list => (
            <li key={list.id}>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={memberOf.includes(list.id)}
                  disabled={membership.isPending}
                  onChange={e =>
                    membership.mutate({
                      listId: list.id,
                      bookId: book.id,
                      member: e.target.checked,
                    })
                  }
                />
                {list.name}
              </label>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ListPicker