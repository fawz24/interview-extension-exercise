import { getPropertyById, type Property } from 'lib';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

export const OfferPage = () => {
  const { id } = useParams();
  const [property, setProperty] = useState<Property | null>(null);

  useEffect(() => {
    if (!id) {
      return;
    }

    void getPropertyById(id).then((property) => {
      setProperty(property);
      chrome.tabs.query({ active: true }).then(([tab]) => {
        chrome.tabs.sendMessage(tab.id!, {
          type: 'fetchedPropertyDetails',
          property,
        });
      });
    });
  }, [id]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-4">{property?.address}</h1>
        <hr className="my-4 border-white-alpha-200" />
        <h2 className="text-xl font-semibold mb-4">
          {property?.documents?.length || 0} Documents
        </h2>
        {property?.documents && property.documents.length > 0 ? (
          <ul className="space-y-2">
            {property.documents.map((document, index) => (
              <li
                key={index}
                className="p-4 rounded-lg border border-white-alpha-200"
              >
                <Link to={`/offers/${property.id}/${document.id}`}>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{document.name}</span>
                    <span className="text-sm text-muted">
                      {document.validations?.length || 0} validation
                      {document.validations?.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">No documents available</p>
        )}
      </div>
    </div>
  );
};
