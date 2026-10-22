import { ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router";

import { Button } from "@/components/ui/button";

interface BackBtnProps {
  title?: string;
  fallbackRoute?: string;
}

export default function BackBtn({
  title = "Go Back",
  fallbackRoute,
}: BackBtnProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    const hasSearchParams = location.search && location.search.trim() !== "";

    if (hasSearchParams && fallbackRoute) {
      navigate(fallbackRoute);
    } else {
      navigate(-1);
    }
  };

  return (
    <Button
      size="sm"
      variant="outline"
      onClick={handleBack}
      className="mb-3 cursor-pointer"
    >
      <ArrowLeft />
      <span>{title}</span>
    </Button>
  );
}
