from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# ============ MODELS ============

class ContactRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    project_type: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "new"

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    project_type: str
    message: str

class PortfolioProject(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    title: str
    category: str
    image_url: str
    description: str

class Testimonial(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    location: str
    content: str
    rating: int
    image_url: Optional[str] = None

class Service(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    title: str
    description: str
    icon: str

# ============ ROUTES ============

@api_router.get("/")
async def root():
    return {"message": "Mimi Deco API"}

# Contact/Devis
@api_router.post("/contact", response_model=dict)
async def create_contact(input: ContactCreate):
    contact_obj = ContactRequest(**input.model_dump())
    doc = contact_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contacts.insert_one(doc)
    return {"success": True, "message": "Votre demande a été envoyée avec succès!"}

@api_router.get("/contacts", response_model=List[dict])
async def get_contacts():
    contacts = await db.contacts.find({}, {"_id": 0}).to_list(100)
    return contacts

# Portfolio
@api_router.get("/portfolio", response_model=List[PortfolioProject])
async def get_portfolio():
    # Return static portfolio data with real Mimi Deco photos
    portfolio = [
        {
            "id": "1",
            "title": "Salon Luxueux Casablanca",
            "category": "Salon",
            "image_url": "https://customer-assets.emergentagent.com/job_27ee2029-9dbd-4b15-b05c-e14c66f7b594/artifacts/ajyl1qoh_mimid3.jpeg",
            "description": "Salon élégant avec canapés en velours bleu et touches dorées - Réalisation Mimi Deco"
        },
        {
            "id": "2",
            "title": "Chambre Moderne",
            "category": "Chambre",
            "image_url": "https://customer-assets.emergentagent.com/job_27ee2029-9dbd-4b15-b05c-e14c66f7b594/artifacts/3f35i3cd_mimi4.jpeg",
            "description": "Chambre raffinée avec tête de lit capitonnée et ambiance chaleureuse - Réalisation Mimi Deco"
        },
        {
            "id": "3",
            "title": "Cuisine Moderne",
            "category": "Cuisine",
            "image_url": "https://images.unsplash.com/photo-1639405069836-f82aa6dcb900?w=800",
            "description": "Cuisine moderne avec îlot central et finitions haut de gamme"
        },
        {
            "id": "4",
            "title": "Salon de Jardin Piscine",
            "category": "Extérieur",
            "image_url": "https://images.unsplash.com/photo-1721222204128-3f8262e14f35?w=800",
            "description": "Salon d'extérieur luxueux face à la piscine et jardin paysager"
        },
        {
            "id": "5",
            "title": "Salle de Bain Luxe Marbre",
            "category": "Salle de bain",
            "image_url": "https://images.unsplash.com/photo-1765745518673-b562b7304a53?w=800",
            "description": "Salle de bain luxueuse en marbre noir et bois avec baignoire îlot"
        },
        {
            "id": "6",
            "title": "Salon Moderne Lustre Cristal",
            "category": "Salon",
            "image_url": "https://images.unsplash.com/photo-1758448755778-90ebf4d0f1e7?w=800",
            "description": "Salon contemporain avec lustre en cristal et canapé modulable beige"
        },
        {
            "id": "7",
            "title": "Chambre Tête de Lit Design",
            "category": "Chambre",
            "image_url": "https://images.unsplash.com/photo-1600054648630-e10e710825f6?w=800",
            "description": "Chambre élégante avec tête de lit capitonnée et tons naturels"
        },
        {
            "id": "8",
            "title": "Salle de Bain Spa",
            "category": "Salle de bain",
            "image_url": "https://images.unsplash.com/photo-1760546120487-ccb54df9838c?w=800",
            "description": "Salle de bain type spa avec douche à l'italienne et baignoire moderne"
        },
        {
            "id": "9",
            "title": "Salon Minimaliste Chic",
            "category": "Salon",
            "image_url": "https://images.unsplash.com/photo-1757262798677-ab4af4455a58?w=800",
            "description": "Salon minimaliste avec mobilier épuré et sol en marbre"
        },
        {
            "id": "10",
            "title": "Vanité Salle de Bain",
            "category": "Salle de bain",
            "image_url": "https://images.unsplash.com/photo-1765745518752-68a289300789?w=800",
            "description": "Meuble vasque moderne avec miroir rond rétroéclairé"
        }
    ]
    return portfolio

# Services
@api_router.get("/services", response_model=List[Service])
async def get_services():
    services = [
        {
            "id": "1",
            "title": "Décoration Intérieure",
            "description": "Transformation complète de vos espaces avec une touche personnalisée et moderne",
            "icon": "Palette"
        },
        {
            "id": "2",
            "title": "Aménagement d'Espaces",
            "description": "Optimisation et réorganisation de vos pièces pour maximiser confort et fonctionnalité",
            "icon": "Layout"
        },
        {
            "id": "3",
            "title": "Conseil en Design",
            "description": "Conseils personnalisés pour vos choix de couleurs, mobilier et accessoires",
            "icon": "Lightbulb"
        },
        {
            "id": "4",
            "title": "Suivi de Projet",
            "description": "Accompagnement complet de A à Z pour la réalisation de votre projet déco",
            "icon": "ClipboardCheck"
        }
    ]
    return services

# Testimonials
@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    testimonials = [
        {
            "id": "1",
            "name": "Fatima Z.",
            "location": "Casablanca",
            "content": "Mimi Deco a transformé notre appartement en un véritable cocon. Le résultat dépasse toutes nos attentes!",
            "rating": 5,
            "image_url": None
        },
        {
            "id": "2",
            "name": "Youssef B.",
            "location": "Rabat",
            "content": "Professionnalisme et créativité au rendez-vous. Je recommande vivement leurs services.",
            "rating": 5,
            "image_url": None
        },
        {
            "id": "3",
            "name": "Amina K.",
            "location": "Marrakech",
            "content": "Une écoute exceptionnelle et des propositions parfaitement adaptées à nos goûts. Merci Mimi Deco!",
            "rating": 5,
            "image_url": None
        }
    ]
    return testimonials

# Include the router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
