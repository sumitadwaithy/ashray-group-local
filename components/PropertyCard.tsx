import React from "react";
import { Property } from "../types";
import { Square, MapPin, Heart, CheckCircle2, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const { t } = useLanguage();

  const slug =
    property.seo?.slug ||
    property.title
      ?.toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-") ||
    property.id;

  const metaTitle =
    property.seo?.metaTitle ||
    property.title ||
    "Property";

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-green-600";
      case "Reserved":
        return "bg-yellow-500";
      case "Token Paid":
        return "bg-orange-500";
      case "Sold":
        return "bg-red-600";
      case "Blocked":
        return "bg-gray-600";
      default:
        return "bg-blue-600";
    }
  };

  return (
    <Link
      to={`/property/${slug}`}
      className="block bg-white rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 group relative"
    >
      {/* IMAGE */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.images?.[0] || "/placeholder.jpg"}
          alt={metaTitle}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />

        {/* BADGES */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-gray-900 bg-white/95 shadow-sm border border-gray-100">
            {property.type}
          </span>

          {property.status !== "Available" && (
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white ${getStatusColor(
                property.status
              )}`}
            >
              {property.status}
            </span>
          )}
        </div>

        {/* VIEWS */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1 text-gray-800 text-xs bg-white/95 px-2 py-1 rounded shadow-sm border border-gray-100 font-medium">
          <Eye className="w-3 h-3 text-gray-500" />
          {property.stats?.views || 0}
        </div>

        {/* WISHLIST */}
        <button
          onClick={(e) => e.preventDefault()}
          className="absolute top-4 right-4 p-2 bg-white/90 rounded-full text-gray-600 hover:text-red-500 shadow-sm"
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-5">
        <p className="text-red-600 font-bold text-xl mb-2">
          {t("call_for_price")}
        </p>

        <h3 className="text-lg font-bold text-gray-900 mb-1 truncate group-hover:text-red-600 transition-colors">
          {property.title}
        </h3>

        <div className="flex items-center text-gray-500 text-sm mb-4">
          <MapPin className="w-3 h-3 mr-1" />
          {property.locality}, Nagpur
        </div>

        <div className="flex justify-between items-center py-4 border-t border-gray-100 text-gray-600 text-sm">
          <div className="flex items-center gap-1">
            <Square className="w-4 h-4 text-yellow-600" />
            {property.plotSize} sqft
          </div>

          <div className="flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            {property.approval}
          </div>
        </div>

        <div
          className={`block w-full text-center mt-2 font-medium py-2 rounded-lg transition-colors border ${
            property.status === "Sold"
              ? "bg-gray-100 text-gray-400 border-gray-200"
              : "bg-gray-50 group-hover:bg-red-600 group-hover:text-white text-gray-700 border-gray-200 group-hover:border-red-600"
          }`}
        >
          {property.status === "Sold" ? "Sold Out" : t("view_details")}
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;