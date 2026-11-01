import { cn } from "cn";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router";

import { Button } from "@/components/ui/button";

interface BackBtnProps {
  title?: string;
  className?: string;
  fallbackRoute?: string;
}

export default function BackBtn({
  title = "Go Back",
  fallbackRoute,
  className,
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
      className={cn("mb-3 cursor-pointer w-fit", className)}
    >
      <ArrowLeft />
      <span>{title}</span>
    </Button>
  );
}
