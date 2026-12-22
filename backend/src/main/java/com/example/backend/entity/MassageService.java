package com.example.backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "massage_services")
public class MassageService {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;

    private String name;

    private String description;

    private Integer price60;

    private Integer price90;

    private Integer price120;

    private String image;

    private boolean active = true;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getPrice60() {
        return price60;
    }

    public void setPrice60(Integer price60) {
        this.price60 = price60;
    }

    public Integer getPrice90() {
        return price90;
    }

    public void setPrice90(Integer price90) {
        this.price90 = price90;
    }

    public Integer getPrice120() {
        return price120;
    }

    public void setPrice120(Integer price120) {
        this.price120 = price120;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;

    }

}
