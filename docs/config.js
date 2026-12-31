export const config = {
  "id": "build",
  "name": "BuildOn",
  "accent": "#f4b76c",
  "description": "A collaborative idea board for moving concepts through five prototype stages.",
  "listTitle": "Idea pipeline",
  "action": "Add idea",
  "titleField": "name",
  "fields": [
    {
      "key": "name",
      "label": "Idea name"
    },
    {
      "key": "owner",
      "label": "Team"
    },
    {
      "key": "stage",
      "label": "Stage",
      "options": [
        "Discover",
        "Define",
        "Design",
        "Prototype",
        "Ready"
      ]
    }
  ],
  "seed": [
    {
      "name": "Campus exchange",
      "owner": "Product team",
      "stage": "Design"
    },
    {
      "name": "Study planner",
      "owner": "Design team",
      "stage": "Prototype"
    }
  ],
  "metrics": [
    {
      "label": "Ideas"
    },
    {
      "label": "In prototype",
      "match": [
        "stage",
        "Prototype"
      ]
    },
    {
      "label": "Ready",
      "match": [
        "stage",
        "Ready"
      ]
    }
  ],
  "advance": [
    "stage",
    [
      "Discover",
      "Define",
      "Design",
      "Prototype",
      "Ready"
    ]
  ]
};
