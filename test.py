import time
import threading

try:
	from pynput.mouse import Controller, Button
	from pynput import keyboard
except ImportError:
	raise SystemExit(
		"Missing dependency 'pynput'. Install it with: pip install pynput"
	)


def main(click_interval: float = 0.1):
	"""
	Repeatedly right-clicks at the current mouse position until ESC is pressed.

	Args:
		click_interval: Seconds to wait between clicks (default: 0.1).
	"""

	mouse = Controller()

	# Capture the current position once and keep clicking there
	target_pos = mouse.position

	stop_event = threading.Event()

	def on_press(key):
		if key == keyboard.Key.esc:
			stop_event.set()
			# Returning False stops the keyboard listener
			return False

	listener = keyboard.Listener(on_press=on_press)
	listener.start()

	print(f"Right-clicking at {target_pos}. Press ESC to stop.")

	try:
		while not stop_event.is_set():
			# Ensure the click happens at the exact target even if the mouse moved
			mouse.position = target_pos
			mouse.click(Button.right, 1)
			time.sleep(click_interval)
	finally:
		# Make sure listener is stopped cleanly
		if listener.is_alive():
			listener.stop()
		print("Stopped.")


if __name__ == "__main__":
	# Small grace period to allow the user to place the cursor
	# Comment out if you prefer immediate start.
	print("Starting in 2 seconds. Move your cursor to target...")
	time.sleep(2)
	main(click_interval=0.1)

