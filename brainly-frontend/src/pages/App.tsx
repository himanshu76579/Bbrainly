import { useEffect, useState } from 'react'

import { Button } from '../components/Button'
import { CardComponent } from '../components/Card'
import { CreateContentModel } from '../components/CreateContentModel'
import { PlusIcon } from '../components/icons/Plusicon'
import { ShareIcon } from '../components/icons/ShareIcon'
import { Sidebar } from '../components/Sidebar'
import { useContent } from '../hooks/useContent'
import axios from 'axios'
import { BACKEND_URL } from '../config'


export function App() {
  const [model, setModel] = useState(true);
  const { contents, setContents,refresh  } = useContent();

  useEffect(() => {
    refresh();
  }, [model]);

  const clearContent = () => {
    // Clear the contents manually
    setContents([]);  // you must expose `setContents` in useContent()
  };

  return (
    <div>
      <Sidebar />
      <div className='p-4 position-relative'>
        <CreateContentModel open={model} onClose={() => setModel(false)} />

        <div className="p-4 ml-72">
          <div className="flex justify-end gap-4 mb-4">
            <Button
              variant="primary"
              startIcon={<PlusIcon size="md" />}
              size="md"
              title="Add content"
              onClick={() => setModel(true)}
            />

            <Button
              onClick={async () => {
                const response = await axios.post(`${BACKEND_URL}/api/v1/brain/share`, {
                  share: true
                }, {
                  headers: {
                    Authorization: localStorage.getItem("token")
                  }
                });
                const shareUrl = `http://localhost:5173/share/${response.data.hash}`;
                alert(shareUrl);
              }}
              variant="primary"
              startIcon={<ShareIcon size="md" />}
              size="md"
              title="Share brain"
            />

            <Button
              onClick={clearContent}
              variant="primary"
              size="md"
              title="Clear content"
            />
          </div>

          <div className="flex gap-4 flex-wrap">
            {contents.map(({ type, link, title }) => (
              <CardComponent
                key={link}
                type={type}
                link={link}
                title={title}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
