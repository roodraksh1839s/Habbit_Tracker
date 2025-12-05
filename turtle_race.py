import turtle
import random 

finish_line = turtle.Turtle()
finish_line.penup()
finish_line.goto(200, 150)
finish_line.pendown()
finish_line.goto(200,-150)
finish_line.hideturtle()


#red Turtle

red_turtle = turtle.Turtle()
red_turtle.shape("turtle")
red_turtle.color('red')
red_turtle.penup()
red_turtle.goto(-200, 100)
red_turtle.right(360)

#Green Turtle

green_turtle = turtle.Turtle()
green_turtle.shape("turtle")
green_turtle.color('green')
green_turtle.penup()
green_turtle.goto(-200, -100)
green_turtle.right(360)

#Turtle race

while True:
    #red turtle
    
    if red_turtle.xcor() >=200:
        red_turtle.goto(0,0)
        red_turtle.hideturtle()
        green_turtle.hideturtle()
        red_turtle.write("RED Turtle is Winner !!")
        break
    else:
        steps = random.randint(1,5)
        red_turtle.forward(steps)
        
    if green_turtle.xcor() >=200:
        green_turtle.goto(0,0)
        green_turtle.hideturtle()
        green_turtle.hideturtle()
        green_turtle.write("GREEN Turtle is winner !!")
        break
    else:
        steps = random.randint(1,5)
        green_turtle.forward(steps)
        
turtle.mainloop()